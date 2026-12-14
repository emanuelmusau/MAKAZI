// Database connection with retry logic

const mongoose = require("mongoose");
const { logInfo, logError, logWarning } = require("../utils/logger");

const connectDB = async () => {
  const maxRetries = 5;
  let retries = 0;

  const connectWithUri = async (mongoURI) => {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });

    logInfo("MongoDB Connected Successfully");

    mongoose.connection.on("disconnected", () => {
      logWarning("MongoDB disconnected");
    });

    mongoose.connection.on("reconnected", () => {
      logInfo("MongoDB reconnected");
    });

    return mongoose.connection;
  };

  while (retries < maxRetries) {
    try {
      const mongoURI = process.env.MONGODB_URI?.trim();
      if (!mongoURI) {
        throw new Error("MONGODB_URI is required");
      }
      return await connectWithUri(mongoURI);
    } catch (error) {
      retries++;
      const retryMessage =
        retries < maxRetries
          ? `Retrying... (${retries}/${maxRetries})`
          : "Max retries exceeded";
      logWarning(
        `MongoDB Connection failed: ${error.message}. ${retryMessage}`,
      );

      if (retries < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 2000 * retries));
      }
    }
  }

  logError("Failed to connect to MongoDB after maximum retries");
  process.exit(1);
};

module.exports = connectDB;
