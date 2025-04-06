const DEFAULT_QR_TYPES = {
    RSVP: {
      name: "rsvp",
      maxUses: 1,
      requires: null,
      expiresAfter: "30d",
      action: "redirect",
      redirectUrl: "/rsvp?guest=${guestId}",
      description: "Pre-event RSVP submission"
    },
    CHECK_IN: {
      name: "check-in",
      maxUses: 1,
      requires: "rsvp",
      expiresAfter: "24h",
      action: "mark-attendance",
      description: "Initial venue entry"
    },
    ATTENDANCE: {
      name: "attendance",
      maxUses: null,
      requires: "check-in",
      action: "track-movement",
      description: "Re-entry and activity tracking"
    }
  };
  
  const QR_ACTIONS = {
    REDIRECT: "redirect",
    MARK_ATTENDANCE: "mark-attendance",
    TRACK_MOVEMENT: "track-movement"
  };
  
  // Duration parsing helper
  const parseDuration = (duration) => {
    if (!duration) return null;
    
    const unit = duration.slice(-1);
    const value = parseInt(duration.slice(0, -1));
    
    switch(unit) {
      case 'd': return value * 24 * 60 * 60; // days to seconds
      case 'h': return value * 60 * 60;      // hours to seconds
      case 'm': return value * 60;           // minutes to seconds
      default: return value;                 // assume seconds
    }
  };
  
  module.exports = { 
    DEFAULT_QR_TYPES, 
    QR_ACTIONS,
    parseDuration
  };