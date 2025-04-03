# Create main project directory
mkdir -p auth-service/{config,controllers,middleware,routes,utils,tests/{integration,unit/{controllers,middleware}},logs,k8s,docs}

# Create files
touch auth-service/config/index.js
touch auth-service/controllers/{qrController.js,healthController.js}
touch auth-service/middleware/{authMiddleware.js,errorMiddleware.js}
touch auth-service/routes/qrRoutes.js
touch auth-service/utils/apiError.js
touch auth-service/tests/integration/qr.test.js
touch auth-service/tests/unit/controllers/qrController.test.js
touch auth-service/tests/unit/middleware/auth.test.js
touch auth-service/logs/{error.log,combined.log}
touch auth-service/k8s/qr-service.yaml
touch auth-service/docs/{integration-guide.md,api.md}
touch auth-service/{.env,.env.example,.gitignore,package.json,README.md,Dockerfile,docker-compose.yml,server.js}

# Create package.json content
cat > auth-service/package.json << 'EOF'
{
  "name": "auth-service",
  "version": "1.0.0",
  "description": "Auth Service for Event Management",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest",
    "lint": "eslint ."
  },
  "dependencies": {
    "axios": "^1.6.0",
    "compression": "^1.7.4",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "express-rate-limit": "^7.1.3",
    "helmet": "^7.1.0",
    "jsonwebtoken": "^9.0.2",
    "morgan": "^1.10.0",
    "qrcode": "^1.5.3",
    "redis": "^4.6.10",
    "swagger-jsdoc": "^6.2.8",
    "swagger-ui-express": "^5.0.0",
    "uuid": "^9.0.1",
    "winston": "^3.11.0"
  },
  "devDependencies": {
    "eslint": "^8.52.0",
    "jest": "^29.7.0",
    "nodemon": "^3.0.1",
    "supertest": "^6.3.3"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF

# Create .gitignore
cat > auth-service/.gitignore << 'EOF'
# Dependency directories
node_modules/

# Environment variables
.env
.env.local
.env.*.local

# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Coverage directory
coverage

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Dist directory
dist

# Docker data
data

# IDE
.idea
.vscode
*.swp
*.swo

# OS specific
.DS_Store
Thumbs.db
EOF

# Install dependencies
cd auth-service && npm install