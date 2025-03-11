// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const createApp = require('./app');

// dotenv.config();

// const PORT = process.env.BACKEND_PORT || 5500;
// const app = createApp(PORT);

// const startServer = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);
//     console.log('Connected to MongoDB');

//     app.listen(PORT, '0.0.0.0', () => {
//       console.log(`Server running on port ${PORT}`);
//       console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
//     });
//   } catch (err) {
//     console.error('MongoDB connection error:', err);
//     process.exit(1);
//   }
// };

// startServer();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const createApp = require('./app');

// Load environment variables
dotenv.config();

const PORT = process.env.BACKEND_PORT || 5500;

// Create database connection function with DI
const connectToDatabase = async (mongooseInstance, uri) => {
  try {
    await mongooseInstance.connect(uri);
    console.log('Connected to MongoDB');
    return true;
  } catch (err) {
    console.error('MongoDB connection error:', err);
    throw err;
  }
};

// Create server function with DI
const startExpressServer = (app, port) => {
  return new Promise((resolve) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on port ${port}`);
      console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
      resolve(server);
    });
  });
};

// Main function that uses the injected dependencies
const startServer = async (
  mongooseInstance = mongoose, 
  appFactory = createApp,
  dbConnector = connectToDatabase,
  serverStarter = startExpressServer,
  port = PORT,
  mongoUri = process.env.MONGODB_URI
) => {
  try {
    const app = appFactory(port);
    await dbConnector(mongooseInstance, mongoUri);
    const server = await serverStarter(app, port);
    
    return { app, server };
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { 
  startServer,
  connectToDatabase,
  startExpressServer
};