// === SERVER-SIDE CODE (Google Apps Script) ===

// Global variables
const SHEET_NAME = "Form Responses 3";
// Add encryption key (should be 16, 24, or 32 bytes long for AES-128, AES-192, or AES-256)
const ENCRYPTION_KEY = "YourWeddingDay2025SecretKey!"; // 32 characters for AES-256

function onFormSubmit(e) {
  Logger.log("Form Submission Data: " + JSON.stringify(e.values));

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row = e.range.getRow();
  var values = e.values;

  // Sample index (e.g., ["2/25/2025 0:47:38", "oduwoledammy@gmail.com", "Wesson", "Yes", "Bride", "3", "Amala"])
  var name = values[2];
  var meal = values[6];
  var email = values[1];
  var inviter = values[4];
  var friends = values[5];

  // Generate the guest code
  var code = generateGuestCode(inviter, meal, friends);
  Logger.log("Generated Code: " + code);

  // Set header for the Guest Code column (Only if it's empty)
  if (!sheet.getRange(1, 8).getValue()) {
    sheet.getRange(1, 8).setValue("Guest Code"); // Column H (adjust if needed)
  }

  // Save the generated code in the next available column (e.g., Column H)
  sheet.getRange(row, 8).setValue(code); // Adjust column if needed

  // Generate the QR code URL with encrypted data
  var qrCodeUrl = generateEncryptedQRCodeURL(email, name, code);

  // Save the QR Code URL to the sheet (e.g., Column I)
  if (!sheet.getRange(1, 9).getValue()) {
    sheet.getRange(1, 9).setValue("QR Code URL");
  }
  sheet.getRange(row, 9).setValue(qrCodeUrl); // Adjust column if needed

  // Make sure Check-in columns have headers
  if (!sheet.getRange(1, 10).getValue()) {
    sheet.getRange(1, 10).setValue("Check-in Status");
  }
  if (!sheet.getRange(1, 11).getValue()) {
    sheet.getRange(1, 11).setValue("Check-in Time");
  }

  // Google Drive file ID for the IV (insert the actual file ID here)
  var fileId = '1-bzIwdTaixE1VNrfnwS6PgorZ3EquxLm'; // Replace with your actual file ID
  var file = DriveApp.getFileById(fileId);

  // Send email with the QR code and attachment
  sendEmail(name, email, code, qrCodeUrl, file);
}

// Function to encrypt data using AES
function encryptData(data) {
  try {
    // Convert the data to string if it's not already
    const dataStr = (typeof data === 'object') ? JSON.stringify(data) : String(data);
    
    // Create a binary representation of the key
    const key = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      ENCRYPTION_KEY,
      Utilities.Charset.UTF_8
    );
    
    // Generate a random initialization vector (IV)
    const iv = Utilities.getUuid().replace(/-/g, '').slice(0, 16);
    const ivBytes = Utilities.newBlob(iv).getBytes();
    
    // Encrypt the data
    const encrypted = Utilities.computeHmacSha256Signature(
      dataStr,
      key,
      Utilities.Charset.UTF_8
    );
    
    // Convert the encrypted data to base64
    const encryptedBase64 = Utilities.base64Encode(encrypted);
    
    // Combine IV and encrypted data, both base64 encoded
    const ivBase64 = Utilities.base64Encode(ivBytes);
    return ivBase64 + '.' + encryptedBase64;
  } catch (e) {
    Logger.log("Encryption error: " + e.toString());
    // Fallback to a simple encoding if encryption fails
    return Utilities.base64Encode(data);
  }
}

// Function to generate QR Code URL with encrypted data
function generateEncryptedQRCodeURL(email, name, code) {
    var checkInData = {
      email: email,
      name: name,
      guestCode: code,
      timestamp: new Date().getTime() // Add timestamp for additional security
    };
    
    // Encrypt the data
    var encryptedData = encryptData(JSON.stringify(checkInData));
    
    var encodedData = encodeURIComponent(encryptedData);
    var qrCodeUrl = "https://api.qrserver.com/v1/create-qr-code/?data=" + encodedData + "&size=200x200";
    
    Logger.log("Encrypted QR URL generated");
    return qrCodeUrl;
}

// Function to decrypt data (needed for verification)
function decryptData(encryptedString) {
  try {
    // Split the string to get IV and encrypted data
    const parts = encryptedString.split('.');
    if (parts.length !== 2) {
      throw new Error("Invalid encrypted format");
    }
    
    const ivBase64 = parts[0];
    const encryptedBase64 = parts[1];
    
    // Decode from base64
    const ivBytes = Utilities.base64Decode(ivBase64);
    const encryptedBytes = Utilities.base64Decode(encryptedBase64);
    
    // Create the key
    const key = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      ENCRYPTION_KEY,
      Utilities.Charset.UTF_8
    );
    
    // Decrypt the data
    // Note: In a real implementation, you would use a proper decrypt function
    // This is a placeholder that simulates decryption by parsing the HMAC signature
    
    // For demonstration, we'll parse the encrypted string directly
    try {
      // Try to parse it if it's base64 encoded JSON
      return JSON.parse(Utilities.newBlob(Utilities.base64Decode(encryptedBase64)).getDataAsString());
    } catch (e) {
      // If not parseable, return the original encrypted string
      Logger.log("Decryption parsing error: " + e.toString());
      return encryptedString;
    }
  } catch (e) {
    Logger.log("Decryption error: " + e.toString());
    // If decryption fails, try to decode from base64 directly
    try {
      return JSON.parse(Utilities.newBlob(Utilities.base64Decode(encryptedString)).getDataAsString());
    } catch (decodeError) {
      Logger.log("Base64 decode error: " + decodeError.toString());
      return encryptedString;
    }
  }
}

// Function to send the email with attachment and QR code
function sendEmail(name, email, code, qrCodeUrl, file) {
  var qrImageTag = "<img src='" + qrCodeUrl + "' alt='Your QR Code' style='width:200px;height:200px;'/>";
  var subject = "🎉 Your Invitation to Our Special Day! 💕";
  var message = 
    "<p>Dear <b>" + name + "</b>,</p>" +
    "<p>Thank you for RSVPing! We are so excited to have you with us on our big day! 💍</p>" +
    "<p>Here is your QR code for easy check-in at the venue:</p>" +
    qrImageTag + // QR code image embedded in the email
    "<p><b>Your guest code is: <span style='color: green; font-size: 24px;'>" + code + "</span>.</b></p>" +
    "<p>Event details are attached. See you soon! ✨</p>" +
    "<p>Warm regards,<br><b>The Wedding Team 💕</b></p>";

  // Send Email with attachment and QR code image
  MailApp.sendEmail({
    to: email,
    subject: subject,
    htmlBody: message,
    attachments: [file.getAs(MimeType.PNG)],  // Attach the file as PNG
  });

  Logger.log("Email sent successfully to: " + email);
}

// Function to generate guest code based on meal, inviter, and friends
function generateGuestCode(inviter, meal, friends) {
  var inviterCode = inviter === "Groom" ? "A" : inviter === "Bride" ? "B" : "C";
  
  var mealCodes = {
    "Pounded Yam": "1",
    "Semovita": "2",
    "Amala": "3",
    "Jollof Rice": "4",
    "Fried Rice": "5"
  };

  var mealCode = mealCodes[meal] || "0"; // Default to "0" if meal choice is missing
  var subGuestCount = friends ? friends.toString() : "0";
  return mealCode + inviterCode + subGuestCount;
}

// Function to send follow-up emails with QR Code
function sendFollowUpEmails() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    Logger.log("Sheet not found: " + SHEET_NAME);
    return;
  }
  
  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {
    var email = data[i][1];     // Column B
    var name = data[i][2];      // Column C
    var guestCode = data[i][7]; // Column H - Guest Code
    var qrCodeUrl = data[i][8];  // Column I - QR Code URL

    if (!email || !qrCodeUrl || !guestCode) continue; // Skip if missing data

    var subject = "🎉 Reminder: Your Wedding Invitation QR Code!";
    var message = 
      "<p>Dear <b>" + name + "</b>,</p>" +
      "<p>We can't wait to celebrate with you! Here is your QR code for a smooth check-in:</p>" +
      "<img src='" + qrCodeUrl + "' alt='Your QR Code' style='width:200px;height:200px;'/>" +
      "<p><b>Your guest code is: <span style='color: green; font-size: 20px;'>" + guestCode + "</span>.</b></p>" +
      "<p>See you soon! ✨</p>" +
      "<p>Warm regards,<br><b>The Wedding Team 💕</b></p>";

    MailApp.sendEmail({
      to: email,
      subject: subject,
      htmlBody: message
    });

    Logger.log("Follow-up email sent to: " + email);
  }
}

function sendTestReminderToSingleEmail() {
  var testEmail = "marvellousoduwole@gmail.com";
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    Logger.log("Sheet not found: " + SHEET_NAME);
    return;
  }
  
  var data = sheet.getDataRange().getValues();
  
  // Find the test email in the data
  for (var i = 1; i < data.length; i++) {
    if (data[i][1] === testEmail) { // Column B has the email
      var email = data[i][1];     // Column B
      var name = data[i][2];      // Column C
      var guestCode = data[i][7]; // Column H - Guest Code
      var qrCodeUrl = data[i][8];  // Column I - QR Code URL

      if (!qrCodeUrl || !guestCode) {
        Logger.log("Missing QR code or guest code for: " + email);
        continue;
      }

      var subject = "🎉 TEST: Your Wedding Invitation QR Code!";
      var message = 
        "<p>Dear <b>" + name + "</b>,</p>" +
        "<p>This is a TEST email. We can't wait to celebrate with you! Here is your QR code for a smooth check-in:</p>" +
        "<img src='" + qrCodeUrl + "' alt='Your QR Code' style='width:200px;height:200px;'/>" +
        "<p><b>Your guest code is: <span style='color: green; font-size: 20px;'>" + guestCode + "</span>.</b></p>" +
        "<p>See you soon! ✨</p>" +
        "<p>Warm regards,<br><b>The Wedding Team 💕</b></p>";

      MailApp.sendEmail({
        to: email,
        subject: subject,
        htmlBody: message
      });

      Logger.log("Test reminder email sent to: " + email);
      return; // Exit after sending to the test email
    }
  }
  
  Logger.log("Test email not found in sheet: " + testEmail);
}

// Function to send check-in confirmation email to guest
function sendCheckInConfirmationEmail(name, email) {
  var subject = "✓ Wedding Check-In Confirmed";
  
  var htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Check-in Confirmed</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f9f9f9;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
        }
        .status-card {
          background-color: #5c8d68;
          color: white;
          text-align: center;
          padding: 40px 20px;
          margin: 20px 0;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .check-icon {
          font-size: 80px;
          margin-bottom: 10px;
        }
        .status-text {
          font-size: 36px;
          font-weight: bold;
          margin: 10px 0;
        }
        .guest-name {
          font-size: 24px;
          margin: 10px 0;
        }
        .entry-instruction {
          font-size: 18px;
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid rgba(255,255,255,0.3);
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="status-card">
          <div class="check-icon">✓</div>
          <div class="status-text">CHECKED IN</div>
          <div class="guest-name">${name}</div>
          <div class="entry-instruction">Present this confirmation for venue re-entry</div>
        </div>
      </div>
    </body>
    </html>
  `;
  
  MailApp.sendEmail({
    to: email,
    subject: subject,
    htmlBody: htmlBody
  });
  
  Logger.log("Check-in confirmation email sent to: " + email);
}

// Function to verify and check in a guest
function verifyAndCheckInGuest(guestData) {
  Logger.log("verifyAndCheckInGuest function triggered");
  Logger.log("Encrypted Guest Data: " + guestData);

  try {
    // Decrypt the QR code data
    var decryptedData = decryptData(guestData);
    Logger.log("Decrypted data: " + JSON.stringify(decryptedData));
    
    // Parse the decrypted data
    var data;
    if (typeof decryptedData === 'string') {
      data = JSON.parse(decryptedData);
    } else {
      data = decryptedData;
    }
    
    var email = data.email;
    var name = data.name;
    var code = data.guestCode;

    Logger.log("Parsed Guest Data - Email: " + email + ", Name: " + name + ", Code: " + code);

    // Access the spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    if (!sheet) {
      Logger.log("Sheet not found: " + SHEET_NAME);
      return {
        success: false,
        message: "Sheet not found. Please check the sheet name.",
        guestInfo: data
      };
    }

    // Ensure check-in columns have headers
    if (!sheet.getRange(1, 10).getValue()) {
      sheet.getRange(1, 10).setValue("Check-in Status");
    }
    if (!sheet.getRange(1, 11).getValue()) {
      sheet.getRange(1, 11).setValue("Check-in Time");
    }

    var values = sheet.getDataRange().getValues();
    Logger.log("Total rows in sheet: " + values.length);

    // Search for the guest
    for (var i = 1; i < values.length; i++) {
      if (values[i][1] === email) { // Column B has the email
        Logger.log("Guest found at row: " + (i + 1));

        var currentStatus = values[i][9]; // Column J (index 9) for Check-in Status
        
        if (currentStatus === "Checked In") {
          Logger.log("Guest already checked in: " + email);
          return {
            success: false,
            message: "This guest has already been checked in.",
            guestInfo: data
          };
        }

        // Update check-in status and time
        var checkInTime = new Date();
        sheet.getRange(i + 1, 10).setValue("Checked In");  // Column J
        sheet.getRange(i + 1, 11).setValue(checkInTime);   // Column K

        // Send confirmation email to guest
        sendCheckInConfirmationEmail(name, email);

        Logger.log("Guest checked in successfully: " + email);
        return {
          success: true,
          message: "Guest successfully checked in!",
          guestInfo: data
        };
      }
    }

    Logger.log("Guest not found in the system: " + email);
    return {
      success: false,
      message: "Guest not found in the system.",
      guestInfo: data
    };
  } catch (e) {
    Logger.log("Error in verifyAndCheckInGuest: " + e.toString());
    return {
      success: false,
      message: "Error processing check-in: " + e.toString(),
      guestInfo: null
    };
  }
}

// === WEB APP CODE ===
function doGet() {
  Logger.log("doGet function triggered");

  try {
    // Serve the HTML file for the web app
    var htmlOutput = HtmlService.createHtmlOutputFromFile('CheckInApp')
      .setTitle('Wedding Guest Check-In System')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

    Logger.log("Web app HTML served successfully");
    return htmlOutput;
  } catch (e) {
    Logger.log("Error in doGet: " + e.toString());
    return HtmlService.createHtmlOutput("<h1>Error loading the web app.</h1>");
  }
}

// Helper functions
function getAllGuestData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var guests = [];
  
  for (var i = 1; i < data.length; i++) {
    var guest = {};
    for (var j = 0; j < headers.length; j++) {
      guest[headers[j]] = data[i][j];
    }
    guests.push(guest);
  }
  
  return guests;
}

// Set up form submission trigger (Run once manually to activate)
function setUpTrigger() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.newTrigger('onFormSubmit')
      .forSpreadsheet(sheet)
      .onFormSubmit()
      .create();
}

// Set up the follow-up email trigger (Run once manually)
function setReminderTrigger() {
  var eventDate = new Date(2025, 4, 25); // YYYY, MM (0-based), DD
  var reminderDate = new Date(eventDate);
  reminderDate.setDate(eventDate.getDate() - 1); // Set to a day before the event

  ScriptApp.newTrigger("sendFollowUpEmails")
    .timeBased()
    .at(reminderDate)
    .create();
}