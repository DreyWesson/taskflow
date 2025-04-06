const defaultQRCodeOptions = {
  errorCorrectionLevel: "H",
  type: "image/png",
  margin: 1,
  width: 300,
  color: {
    dark: "#000000",
    light: "#FFFFFF",
  },
};

const fetchQRData = async (redisKey, redisClient) => {
  const data = await redisClient.get(redisKey);
  if (!data) throw new ApiError(404, "QR code not found or expired");
  return JSON.parse(data);
};

const trackQRCodeAccess = async (redisKey, qrData, redisClient) => {
  const now = Date.now();
  const updatedData = {
    ...qrData,
    accessCount: (qrData.accessCount || 0) + 1,
    lastAccessed: now,
  };

  await redisClient.set(redisKey, JSON.stringify(updatedData), {
    KEEPTTL: true,
  });
  return updatedData;
};

const buildSecurePayload = async (qrData, redisClient) => {
  const common = {
    qrId: qrData.qrId,
    eventId: qrData.eventId,
    type: qrData.qrType,
  };

  if (["event", "rsvp"].includes(qrData.qrType)) {
    return await createSecurePayload(
      { ...common, url: qrData.payload },
      redisClient
    );
  }

  return await createSecurePayload(
    {
      ...common,
      guestId: qrData.guestId,
      guestName: qrData.guestName,
      timestamp: Date.now(),
    },
    redisClient
  );
};

const generateAccessToken = (qrId) => {
  return crypto
    .createHmac("sha256", config.QR_SECRET_KEY)
    .update(`${qrId}:${Date.now()}:retrieve`)
    .digest("hex")
    .substring(0, 16);
};

module.exports = {
  defaultQRCodeOptions,
  generateAccessToken,
  buildSecurePayload,
  trackQRCodeAccess,
  fetchQRData,
};
