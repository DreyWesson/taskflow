/**
 * PostgreSQL database queries for QR code service
 */

// Find a QR code by ID
const findQRCodeById = async (db, qrId) => {
    return await db.models.QRCode.findByPk(qrId);
  };
  
  // Create or update a QR code
  const createOrUpdateQRCode = async (db, qrData, transaction) => {
    const {
      qrId,
      eventId,
      guestId,
      qrType,
      isUniversal,
      fallbackCode,
      status,
      url,
      expiresAt
    } = qrData;
  
    // Check if QR code exists
    const existingQR = await db.models.QRCode.findByPk(qrId, { transaction });
    
    if (existingQR) {
      // Update existing QR code
      await existingQR.update({
        status,
        updatedAt: new Date()
      }, { transaction });
      return existingQR;
    } else {
      // Create new QR code
      return await db.models.QRCode.create({
        qrId,
        eventId,
        guestId: guestId || null,
        qrType: qrType || null,
        isUniversal: isUniversal || false,
        fallbackCode,
        status,
        url,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        createdAt: new Date()
      }, { transaction });
    }
  };
  
  // Find or create event
  const findOrCreateEvent = async (db, eventId, eventName, config, transaction) => {
    const [event] = await db.models.Event.findOrCreate({
      where: { eventId },
      defaults: {
        name: eventName || `Event ${eventId}`,
        config: config || {}
      },
      transaction
    });
    
    return event;
  };
  
  // Find or create guest
  const findOrCreateGuest = async (db, guestId, eventId, displayName, transaction) => {
    const [guest] = await db.models.Guest.findOrCreate({
      where: { guestId },
      defaults: {
        eventId,
        displayName: displayName || `Guest ${guestId}`
      },
      transaction
    });
    
    return guest;
  };
  
  // Record check-in
  const recordCheckIn = async (db, checkInData, transaction) => {
    const {
      eventId,
      guestId,
      qrId,
      locationId,
      action,
      metadata
    } = checkInData;
    
    return await db.models.CheckIn.create({
      eventId,
      guestId: guestId || null,
      qrId: qrId || null,
      locationId: locationId || "default",
      action,
      metadata: metadata || {},
      timestamp: new Date()
    }, { transaction });
  };
  
  // Find or create location
  const findOrCreateLocation = async (db, eventId, locationId, locationName, transaction) => {
    const [location] = await db.models.Location.findOrCreate({
      where: { eventId, locationId },
      defaults: {
        name: locationName || `Location ${locationId}`
      },
      transaction
    });
    
    return location;
  };
  
  // Get check-ins by day for an event
  const getCheckInsByDay = async (db, eventId, days = 30) => {
    const result = await db.sequelize.query(
      `
      SELECT 
        date_trunc('day', timestamp) AS day,
        COUNT(*) AS count
      FROM "CheckIns"
      WHERE 
        "eventId" = :eventId AND
        timestamp > current_date - interval ':days days'
      GROUP BY day
      ORDER BY day
      `,
      {
        replacements: { eventId, days },
        type: db.sequelize.QueryTypes.SELECT
      }
    );
  
    return result.map(row => ({
      day: new Date(row.day).toISOString().split('T')[0],
      count: parseInt(row.count)
    }));
  };
  
  // Get top locations by check-in count
  const getTopLocations = async (db, eventId, limit = 5) => {
    const result = await db.sequelize.query(
      `
      SELECT 
        "locationId",
        COUNT(*) AS count
      FROM "CheckIns"
      WHERE "eventId" = :eventId
      GROUP BY "locationId"
      ORDER BY count DESC
      LIMIT :limit
      `,
      {
        replacements: { eventId, limit },
        type: db.sequelize.QueryTypes.SELECT
      }
    );
  
    return result.map(row => ({
      locationId: row.locationId,
      count: parseInt(row.count)
    }));
  };
  
  // Get unique guest count
  const getUniqueGuestCount = async (db, eventId, transaction) => {
    return await db.models.CheckIn.count({
      distinct: true,
      col: 'guestId',
      where: {
        eventId,
        action: 'check-in'
      },
      transaction
    });
  };
  
  // Get check-ins by hour
  const getCheckInsByHour = async (db, eventId, transaction) => {
    const result = await db.sequelize.query(
      `
      SELECT 
        date_trunc('hour', timestamp) AS hour,
        COUNT(*) AS count
      FROM "CheckIns"
      WHERE "eventId" = :eventId
      GROUP BY hour
      ORDER BY hour
      `,
      {
        replacements: { eventId },
        type: db.sequelize.QueryTypes.SELECT,
        transaction
      }
    );
  
    return result.map(row => ({
      hour: row.hour,
      count: parseInt(row.count)
    }));
  };
  
  // Get check-ins by location
  const getCheckInsByLocation = async (db, eventId, transaction) => {
    const result = await db.models.CheckIn.findAll({
      attributes: [
        'locationId',
        [db.sequelize.fn('COUNT', db.sequelize.col('*')), 'count']
      ],
      where: { eventId },
      group: ['locationId'],
      transaction
    });
  
    return result.map(row => ({
      locationId: row.locationId,
      count: parseInt(row.get('count'))
    }));
  };
  
  // Get QR codes by type
  const getQRCodesByType = async (db, eventId, transaction) => {
    const result = await db.models.QRCode.findAll({
      attributes: [
        'qrType',
        [db.sequelize.fn('COUNT', db.sequelize.col('*')), 'count']
      ],
      where: { eventId },
      group: ['qrType'],
      transaction
    });
  
    return result.map(row => ({
      type: row.qrType || 'universal',
      count: parseInt(row.get('count'))
    }));
  };
  
  // Export all query functions
  module.exports = {
    findQRCodeById,
    createOrUpdateQRCode,
    findOrCreateEvent,
    findOrCreateGuest,
    recordCheckIn,
    findOrCreateLocation,
    getCheckInsByDay,
    getTopLocations,
    getUniqueGuestCount,
    getCheckInsByHour,
    getCheckInsByLocation,
    getQRCodesByType
  };