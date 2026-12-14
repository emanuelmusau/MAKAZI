// Logging utility for better debugging

const logError = (error) => {
  console.error("❌ Error:", {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
  });
};

const logInfo = (message) => {
  console.log(`✓ ${message}`);
};

const logWarning = (message) => {
  console.warn(`⚠️  ${message}`);
};

module.exports = {
  logError,
  logInfo,
  logWarning,
};
