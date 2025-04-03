# QR Code Service Integration Guide

This guide provides detailed instructions for integrating the QR Code Service with other microservices in the Oporify platform.

## Service Overview

The QR Code Service handles:
1. QR code generation for events, RSVPs, and check-ins
2. QR code validation and verification
3. Guest check-in processing
4. QR code statistics

## Integration Points

### 1. Authentication Service Integration

The QR Code Service relies on JWT tokens provided by the Authentication Service.

#### How to Implement:

1. Ensure the `JWT_SECRET` matches between services
2. Include a valid JWT in the `Authorization` header for all requests:
   ```
   Authorization: Bearer your_jwt_token
   ```
3. User roles are validated for certain endpoints

#### Required Token Claims:
```json
{
  "id": "user-id",
  "email": "user@example.com",
  "roles": ["user", "event-staff", "event-owner", "admin"]
}
```

### 2. Event Service Integration

The QR Code Service sends check-in data to the Event Service for persistent storage.

#### How to Implement:

1. Set the correct `EVENT_SERVICE_URL` in the configuration
2. The Event Service should expose an endpoint: `POST /api/v1/events/:eventId/check-in`
3. The endpoint should accept the check-in data format:
   ```json
   {
     "checkInId": "uuid",
     "eventId": "event-id",
     "guestId": "guest-id",
     "guestName": "Guest Name",
     "timestamp": "2023-10-20T15:30:45Z",
     "notes": "Optional notes",
     "qrId": "qr-code-id",
     "staffId": "staff-user-id"
   }
   ```

#### Example Event Service Implementation:
```javascript
// Event Service route handler
router.post('/api/v1/events/:eventId/check-in', authMiddleware, async (req, res) => {
  try {
    const { eventId } = req.params;
    const checkInData = req.body;
    
    // Validate event existence
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ 
        success: false, 
        message: 'Event not found' 
      });
    }
    
    // Record check-in in database
    const checkIn = await CheckIn.create({
      ...checkInData,
      eventId
    });
    
    // Update event statistics
    await Event.updateOne(
      { _id: eventId },
      { $inc: { checkInCount: 1 } }
    );
    
    res.status(200).json({
      success: true,
      checkIn
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to record check-in',
      error: error.message
    });
  }
});
```

### 3. User Service Integration

The QR Code Service validates user roles with the User Service for event-specific permissions.

#### How to Implement:

1. Set the correct `USER_SERVICE_URL` in the configuration
2. The User Service should expose an endpoint: `GET /api/v1/users/:userId/events/:eventId/roles`
3. The endpoint should return the user's roles for the specific event:
   ```json
   {
     "userId": "user-id",
     "eventId": "event-id",
     "roles": ["event-owner", "event-staff"]
   }
   ```

#### Example User Service Implementation:
```javascript
// User Service route handler
router.get('/api/v1/users/:userId/events/:eventId/roles', authMiddleware, async (req, res) => {
  try {
    const { userId, eventId } = req.params;
    
    // Verify the requesting user has permission to access this information
    if (req.user.id !== userId && !req.user.roles.includes('admin')) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }
    
    // Get user's event roles from database
    const eventUser = await EventUser.findOne({ userId, eventId });
    
    if (!eventUser) {
      return res.status(200).json({
        userId,
        eventId,
        roles: []
      });
    }
    
    res.status(200).json({
      userId,
      eventId,
      roles: eventUser.roles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get user event roles',
      error: error.message
    });
  }
});
```

### 4. Database Integration

The QR Code Service uses Redis for primary storage and can optionally sync with PostgreSQL.

#### Redis Schema:

- **QR Codes**: `qr:{qrId}` → JSON string of QR data
- **Check-ins**: `checkin:{checkInId}` → JSON string of check-in data
- **Event Check-ins**: `event:{eventId}:checkins` → Set of check-in IDs
- **Guest Check-in Status**: `event:{eventId}:guest:{guestId}:checkedin` → Check-in timestamp

#### PostgreSQL Schema (for long-term storage):

```sql
-- QR Codes table
CREATE TABLE qr_codes (
  qr_id UUID PRIMARY KEY,
  event_id VARCHAR(255) NOT NULL,
  guest_id VARCHAR(255),
  guest_name VARCHAR(255),
  qr_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  payload TEXT,
  is_used BOOLEAN DEFAULT FALSE,
  used_at TIMESTAMP
);

-- Check-ins table
CREATE TABLE check_ins (
  check_in_id UUID PRIMARY KEY,
  event_id VARCHAR(255) NOT NULL,
  guest_id VARCHAR(255) NOT NULL,
  guest_name VARCHAR(255),
  staff_id VARCHAR(255) NOT NULL,
  qr_id UUID NOT NULL REFERENCES qr_codes(qr_id),
  timestamp TIMESTAMP NOT NULL DEFAULT NOW(),
  notes TEXT
);

-- Create indexes
CREATE INDEX idx_qr_codes_event_id ON qr_codes(event_id);
CREATE INDEX idx_qr_codes_guest_id ON qr_codes(guest_id);
CREATE INDEX idx_check_ins_event_id ON check_ins(event_id);
CREATE INDEX idx_check_ins_guest_id ON check_ins(guest_id);
```

## Frontend Integration

### 1. Generating QR Codes

To generate a QR code for an event:

```javascript
const generateQRCode = async (eventId, coupleName) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'event',
      coupleName,
      baseUrl: 'https://oporify.com'
    })
  });

  const data = await response.json();
  return data.qrCodeData; // Base64 encoded QR code image
};
```

### 2. Validating QR Codes at Event Check-in

```javascript
const validateQRCode = async (qrPayload, eventId) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/check-in', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${staffToken}`
    },
    body: JSON.stringify({
      qrPayload,
      eventId,
      checkInNotes: 'Checked in at main entrance'
    })
  });

  return await response.json();
};
```

### 3. Batch Generating QR Codes for Guest List

```javascript
const generateBatchQRCodes = async (eventId, coupleName, guests) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/batch', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'rsvp',
      coupleName,
      baseUrl: 'https://oporify.com',
      guests, // Array of guest objects with guestId
      expiryHours: 720 // 30 days expiry
    })
  });

  return await response.json();
};
```

### 4. Displaying Event QR Code Statistics

```javascript
const getEventQRStats = async (eventId) => {
  const response = await fetch(`https://api.oporify.com/qr-service/api/v1/qr/event/${eventId}/stats`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${userToken}`
    }
  });

  return await response.json();
};
```

## Handling QR Code Scanning in Mobile App

For mobile apps, implement QR code scanning with these steps:

1. Use a QR code scanning library (e.g., react-native-camera, expo-barcode-scanner)
2. When a QR code is detected, extract the payload
3. Send the payload to the validation endpoint
4. Process the response accordingly

Example in React Native:

```javascript
import { BarCodeScanner } from 'expo-barcode-scanner';

const ScanQRScreen = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ type, data }) => {
    setScanned(true);
    try {
      const result = await validateQRCode(data, currentEventId);
      if (result.success) {
        // Show success message
        Alert.alert('Success', `Checked in ${result.guestName}`);
      } else {
        // Show error message
        Alert.alert('Error', result.reason || 'Invalid QR code');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to validate QR code');
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={{ width: '100%', height: '100%' }}
      />
      {scanned && (
        <Button title="Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};
```

## Advanced Integration Scenarios

### 1. Offline Check-in Support

For events with unreliable internet connectivity, implement offline check-in:

```javascript
// Store QR codes locally for offline validation
const prepareOfflineValidation = async (eventId) => {
  // Fetch a list of valid QR codes for this event
  const response = await fetch(`https://api.oporify.com/qr-service/api/v1/qr/event/${eventId}/offline-data`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${staffToken}`
    }
  });
  
  const data = await response.json();
  
  // Store in local storage
  await AsyncStorage.setItem(`event_${eventId}_offline_data`, JSON.stringify(data));
  
  return data;
};

// Offline QR validation
const validateQRCodeOffline = async (qrPayload, eventId) => {
  try {
    // Parse the QR payload
    const parsedPayload = JSON.parse(qrPayload);
    const { data, signature } = parsedPayload;
    
    // Get offline data
    const offlineData = JSON.parse(await AsyncStorage.getItem(`event_${eventId}_offline_data`));
    
    // Validate against offline data
    const qrId = data.qrId;
    const guestData = offlineData.guests[qrId];
    
    if (!guestData) {
      return {
        valid: false,
        reason: 'QR code not found in offline data'
      };
    }
    
    // Store check-in for later sync
    const checkIn = {
      qrId,
      eventId,
      guestId: guestData.guestId,
      guestName: guestData.guestName,
      timestamp: new Date().toISOString(),
      offlineProcessed: true
    };
    
    // Add to offline queue
    const offlineCheckIns = JSON.parse(await AsyncStorage.getItem('offline_check_ins') || '[]');
    offlineCheckIns.push(checkIn);
    await AsyncStorage.setItem('offline_check_ins', JSON.stringify(offlineCheckIns));
    
    return {
      valid: true,
      data: guestData,
      offlineProcessed: true
    };
  } catch (error) {
    return {
      valid: false,
      reason: 'Failed to process offline check-in',
      error: error.message
    };
  }
};

// Sync offline check-ins when back online
const syncOfflineCheckIns = async () => {
  const offlineCheckIns = JSON.parse(await AsyncStorage.getItem('offline_check_ins') || '[]');
  
  if (offlineCheckIns.length === 0) {
    return { synced: 0 };
  }
  
  // Batch sync
  try {
    const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/sync-offline-check-ins', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${staffToken}`
      },
      body: JSON.stringify({
        checkIns: offlineCheckIns
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      // Clear synced check-ins
      await AsyncStorage.setItem('offline_check_ins', '[]');
    }
    
    return result;
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};
```

### 2. QR Code Customization

For branded QR codes:

```javascript
const generateBrandedQRCode = async (eventId, coupleName, brandingOptions) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'event',
      coupleName,
      baseUrl: 'https://oporify.com',
      customOptions: {
        color: {
          dark: brandingOptions.primaryColor || '#000000',
          light: brandingOptions.backgroundColor || '#FFFFFF'
        },
        errorCorrectionLevel: 'H', // Higher error correction for logo overlay
        margin: 2
      }
    })
  });

  const data = await response.json();
  const qrImage = data.qrCodeData;
  
  // Post-process the QR code with a custom logo overlay
  if (brandingOptions.logoUrl) {
    return await overlayLogoOnQR(qrImage, brandingOptions.logoUrl);
  }
  
  return qrImage;
};

// Helper function to overlay logo on QR code
const overlayLogoOnQR = async (qrBase64, logoUrl) => {
  // Implementation depends on your frontend platform
  // For React Native, you might use a library like react-native-svg
  // For web, you can use canvas
  
  // Example web implementation:
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const qrImage = new Image();
    qrImage.onload = () => {
      canvas.width = qrImage.width;
      canvas.height = qrImage.height;
      
      // Draw QR code
      ctx.drawImage(qrImage, 0, 0);
      
      // Draw logo
      const logo = new Image();
      logo.onload = () => {
        // Calculate logo size (25% of QR code)
        const logoSize = qrImage.width * 0.25;
        const logoX = (qrImage.width - logoSize) / 2;
        const logoY = (qrImage.height - logoSize) / 2;
        
        // Draw logo with white background for better visibility
        ctx.fillStyle = 'white';
        ctx.fillRect(logoX - 2, logoY - 2, logoSize + 4, logoSize + 4);
        ctx.drawImage(logo, logoX, logoY, logoSize, logoSize);
        
        // Convert back to base64
        resolve(canvas.toDataURL('image/png'));
      };
      
      logo.onerror = reject;
      logo.src = logoUrl;
    };
    
    qrImage.onerror = reject;
    qrImage.src = qrBase64;
  });
};
```

### 3. WhatsApp Integration

For sending QR codes via WhatsApp Business API:

```javascript
const sendQRCodeViaWhatsApp = async (phoneNumber, eventId, guestId, coupleName) => {
  // First, generate the QR code
  const generateResponse = await fetch('https://api.oporify.com/qr-service/api/v1/qr/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      guestId,
      qrType: 'rsvp',
      coupleName,
      baseUrl: 'https://oporify.com'
    })
  });

  const qrData = await generateResponse.json();
  
  // Then, send it via WhatsApp service
  const response = await fetch('https://api.oporify.com/whatsapp-service/api/v1/messages/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      to: phoneNumber,
      type: 'image',
      image: {
        url: qrData.qrCodeData,
        caption: `Your RSVP QR code for ${coupleName}'s event. Present this when you arrive.`
      }
    })
  });

  return await response.json();
};
```

## Best Practices for Integration

1. **Error Handling**: Always handle API errors gracefully
   ```javascript
   try {
     const response = await fetch('...');
     const data = await response.json();
     
     if (!response.ok) {
       throw new Error(data.message || 'API request failed');
     }
     
     return data;
   } catch (error) {
     console.error('QR Service Error:', error);
     // Show user-friendly error message
     return { success: false, error: error.message };
   }
   ```

2. **Caching**: Cache QR codes on the client side when appropriate
   ```javascript
   // Cache QR code locally with expiry
   const cacheQRCode = (qrId, qrData, expiryMinutes = 60) => {
     const cache = {
       data: qrData,
       expires: Date.now() + (expiryMinutes * 60 * 1000)
     };
     localStorage.setItem(`qr_${qrId}`, JSON.stringify(cache));
   };
   
   // Retrieve cached QR code if valid
   const getCachedQRCode = (qrId) => {
     const cached = localStorage.getItem(`qr_${qrId}`);
     if (!cached) return null;
     
     const cache = JSON.parse(cached);
     if (cache.expires < Date.now()) {
       localStorage.removeItem(`qr_${qrId}`);
       return null;
     }
     
     return cache.data;
   };
   ```

3. **Offline Support**: Implement offline scanning capability with sync when back online
4. **Rate Limiting**: Respect the API rate limits
5. **Security**: Never expose QR secret keys in client-side code
6. **Validation**: Always validate QR codes before taking actions
7. **Timeout Handling**: Implement proper timeout handling for API requests

## Common Integration Issues

1. **JWT Token Expiration**: Ensure your authentication logic refreshes tokens
   ```javascript
   // Refresh token handler
   const refreshTokenIfNeeded = async () => {
     const tokenExpiry = getTokenExpiry(currentToken);
     
     // Refresh if token expires in less than 5 minutes
     if (tokenExpiry - Date.now() < 5 * 60 * 1000) {
       const newToken = await refreshToken();
       setCurrentToken(newToken);
       return newToken;
     }
     
     return currentToken;
   };
   
   // Use in API calls
   const apiCall = async (url, options) => {
     const token = await refreshTokenIfNeeded();
     
     return fetch(url, {
       ...options,
       headers: {
         ...options.headers,
         'Authorization': `Bearer ${token}`
       }
     });
   };
   ```

2. **Cross-Origin Issues**: Configure CORS properly in development
3. **QR Code Size**: Consider optimal QR code size for different devices
4. **Camera Permissions**: Handle camera permission flows properly
5. **QR Code Expiry**: Inform users when QR codes are expired

## Need Help?

If you encounter issues integrating the QR Code Service, contact:

- Documentation: https://docs.oporify.com/qr-service
- Support: api-support@oporify.com
- API Status Page: https://status.oporify.com# QR Code Service Integration Guide

This guide provides instructions for integrating the QR Code Service with other microservices in the Oporify platform.

## Service Overview

The QR Code Service handles:
1. QR code generation for events, RSVPs, and check-ins
2. QR code validation and verification
3. Guest check-in processing
4. QR code statistics

## Integration Points

### 1. Authentication Service Integration

The QR Code Service relies on JWT tokens provided by the Authentication Service.

#### How to Implement:

1. Ensure the `JWT_SECRET` matches between services
2. Include a valid JWT in the `Authorization` header for all requests:
   ```
   Authorization: Bearer your_jwt_token
   ```
3. User roles are validated for certain endpoints

### 2. Event Service Integration

The QR Code Service sends check-in data to the Event Service for persistent storage.

#### How to Implement:

1. Set the correct `EVENT_SERVICE_URL` in the configuration
2. The Event Service should expose an endpoint: `POST /api/v1/events/:eventId/check-in`
3. The endpoint should accept the check-in data format:
   ```json
   {
     "checkInId": "uuid",
     "eventId": "event-id",
     "guestId": "guest-id",
     "guestName": "Guest Name",
     "timestamp": "2023-10-20T15:30:45Z",
     "notes": "Optional notes",
     "qrId": "qr-code-id",
     "staffId": "staff-user-id"
   }
   ```

### 3. User Service Integration

The QR Code Service validates user roles with the User Service for event-specific permissions.

#### How to Implement:

1. Set the correct `USER_SERVICE_URL` in the configuration
2. The User Service should expose an endpoint: `GET /api/v1/users/:userId/events/:eventId/roles`
3. The endpoint should return the user's roles for the specific event:
   ```json
   {
     "userId": "user-id",
     "eventId": "event-id",
     "roles": ["event-owner", "event-staff"]
   }
   ```

## Frontend Integration

### 1. Generating QR Codes

To generate a QR code for an event:

```javascript
const generateQRCode = async (eventId, coupleName) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'event',
      coupleName,
      baseUrl: 'https://oporify.com'
    })
  });

  const data = await response.json();
  return data.qrCodeData; // Base64 encoded QR code image
};
```

### 2. Validating QR Codes at Event Check-in

```javascript
const validateQRCode = async (qrPayload, eventId) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/check-in', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${staffToken}`
    },
    body: JSON.stringify({
      qrPayload,
      eventId,
      checkInNotes: 'Checked in at main entrance'
    })
  });

  return await response.json();
};
```

### 3. Batch Generating QR Codes for Guest List

```javascript
const generateBatchQRCodes = async (eventId, coupleName, guests) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/batch', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'rsvp',
      coupleName,
      baseUrl: 'https://oporify.com',
      guests, // Array of guest objects with guestId
      expiryHours: 720 // 30 days expiry
    })
  });

  return await response.json();
};
```

## Handling QR Code Scanning in Mobile App

For mobile apps, implement QR code scanning with these steps:

1. Use a QR code scanning library (e.g., react-native-camera, expo-barcode-scanner)
2. When a QR code is detected, extract the payload
3. Send the payload to the validation endpoint
4. Process the response accordingly

Example in React Native:

```javascript
import { BarCodeScanner } from 'expo-barcode-scanner';

const ScanQRScreen = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ type, data }) => {
    setScanned(true);
    try {
      const result = await validateQRCode(data, currentEventId);
      if (result.success) {
        // Show success message
        Alert.alert('Success', `Checked in ${result.guestName}`);
      } else {
        // Show error message
        Alert.alert('Error', result.reason || 'Invalid QR code');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to validate QR code');
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={{ width: '100%', height: '100%' }}
      />
      {scanned && (
        <Button title="Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};
```

## Best Practices for Integration

1. **Error Handling**: Always handle API errors gracefully
2. **Caching**: Cache QR codes on the client side when appropriate
3. **Offline Support**: Implement offline scanning capability with sync when back online
4. **Rate Limiting**: Respect the API rate limits
5. **Security**: Never expose QR secret keys in client-side code
6. **Validation**: Always validate QR codes before taking actions
7. **Timeout Handling**: Implement proper timeout handling for API requests

## Common Integration Issues

1. **JWT Token Expiration**: Ensure your authentication logic refreshes tokens
2. **Cross-Origin Issues**: Configure CORS properly in development
3. **QR Code Size**: Consider optimal QR code size for different devices
4. **Camera Permissions**: Handle camera permission flows properly
5. **QR Code Expiry**: Inform users when QR codes are expired

## Need Help?

If you encounter issues integrating the QR Code Service, contact:

- Documentation: https://docs.oporify.com/qr-service
- Support: api-support@oporify.com
- API Status Page: https://status.oporify.com