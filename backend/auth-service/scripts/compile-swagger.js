#!/usr/bin/env node

/**
 * Script to compile and validate the Swagger documentation
 * Usage: node scripts/compile-swagger.js [output-path]
 */

const path = require('path');
const { generateSwaggerFile, validateSwaggerSpec } = require('../config/swagger');
const logger = require('../utils/logger');

// Get output path from command line argument or use default
const outputPath = process.argv[2] || path.resolve(__dirname, '../dist/swagger.json');

// Validate the swagger specification
logger.info('Validating Swagger specification...');
const isValid = validateSwaggerSpec();

if (!isValid) {
  logger.error('Swagger validation failed!');
  process.exit(1);
}

logger.info('Swagger specification is valid');

// Generate the swagger file
logger.info(`Generating Swagger file at: ${outputPath}`);
const success = generateSwaggerFile(outputPath);

if (success) {
  logger.info('Swagger compilation completed successfully!');
} else {
  logger.error('Failed to generate Swagger documentation');
  process.exit(1);
}