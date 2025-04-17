/**
 * Multi-Factor Authentication related schemas
 */
module.exports = {
    MfaVerify: {
      type: 'object',
      required: ['userId', 'token'],
      properties: {
        userId: {
          type: 'string',
          format: 'uuid',
          description: 'User ID'
        },
        token: {
          type: 'string',
          description: 'MFA token/code from authenticator app'
        }
      }
    },
    MfaBackupVerify: {
      type: 'object',
      required: ['userId', 'backupCode'],
      properties: {
        userId: {
          type: 'string',
          format: 'uuid',
          description: 'User ID'
        },
        backupCode: {
          type: 'string',
          description: 'MFA backup code'
        }
      }
    },
    MfaSetup: {
      type: 'object',
      properties: {
        secret: {
          type: 'string',
          description: 'MFA secret key'
        },
        qrCode: {
          type: 'string',
          description: 'QR code image data URL'
        }
      }
    },
    MfaConfirm: {
      type: 'object',
      required: ['token'],
      properties: {
        token: {
          type: 'string',
          description: 'MFA token/code from authenticator app'
        }
      }
    },
    MfaDisable: {
      type: 'object',
      required: ['password'],
      properties: {
        password: {
          type: 'string',
          format: 'password',
          description: 'Current password for verification'
        }
      }
    },
    MfaSetupSuccessResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        message: {
          type: 'string',
          description: 'Success message'
        },
        backupCodes: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Backup codes for MFA recovery'
        }
      }
    }
  };