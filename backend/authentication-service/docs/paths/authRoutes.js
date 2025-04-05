// /**
//  * Authentication API endpoints
//  */
// module.exports = {
//     '/auth/register': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Register a new user',
//         description: 'Create a new user account',
//         operationId: 'registerUser',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/Register'
//               }
//             }
//           }
//         },
//         responses: {
//           '201': {
//             description: 'User registered successfully',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/RegisterSuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '409': {
//             $ref: '#/components/responses/Conflict'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/login': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Authenticate user',
//         description: 'Login with email and password',
//         operationId: 'loginUser',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/Login'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Login successful or MFA required',
//             content: {
//               'application/json': {
//                 schema: {
//                   oneOf: [
//                     {
//                       $ref: '#/components/schemas/LoginResponse'
//                     },
//                     {
//                       $ref: '#/components/schemas/LoginMfaRequiredResponse'
//                     }
//                   ]
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '403': {
//             description: 'Account is locked or requires email verification',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/ErrorResponse'
//                 }
//               }
//             }
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/mfa/verify': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Verify MFA token',
//         description: 'Verify MFA token during login',
//         operationId: 'verifyMfa',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/MfaVerify'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'MFA verification successful',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/LoginResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/mfa/verify-backup': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Verify MFA backup code',
//         description: 'Verify MFA backup code during login',
//         operationId: 'verifyMfaBackup',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/MfaBackupVerify'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Backup code verification successful',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/LoginResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/refresh-token': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Refresh access token',
//         description: 'Get a new access token using a refresh token',
//         operationId: 'refreshToken',
//         requestBody: {
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/RefreshToken'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Token refreshed successfully',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/TokenRefreshResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/logout': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Logout user',
//         description: 'Invalidate access and refresh tokens',
//         operationId: 'logoutUser',
//         security: [
//           {
//             bearerAuth: []
//           }
//         ],
//         requestBody: {
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/Logout'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Logout successful',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/verify-email': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Verify email',
//         description: 'Verify user email with token',
//         operationId: 'verifyEmail',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/VerifyEmail'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Email verified successfully',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/resend-verification': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Resend verification email',
//         description: 'Request a new verification email',
//         operationId: 'resendVerificationEmail',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/ResendVerification'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Verification email sent',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/forgot-password': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Request password reset',
//         description: 'Send password reset email',
//         operationId: 'forgotPassword',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/ForgotPassword'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Password reset instructions sent',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/reset-password': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Reset password',
//         description: 'Reset password with token',
//         operationId: 'resetPassword',
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/ResetPassword'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Password reset successful',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '429': {
//             $ref: '#/components/responses/TooManyRequests'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/change-password': {
//       post: {
//         tags: ['Authentication'],
//         summary: 'Change password',
//         description: 'Change user password',
//         operationId: 'changePassword',
//         security: [
//           {
//             bearerAuth: []
//           }
//         ],
//         requestBody: {
//           required: true,
//           content: {
//             'application/json': {
//               schema: {
//                 $ref: '#/components/schemas/ChangePassword'
//               }
//             }
//           }
//         },
//         responses: {
//           '200': {
//             description: 'Password changed successfully',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SuccessResponse'
//                 }
//               }
//             }
//           },
//           '400': {
//             $ref: '#/components/responses/BadRequest'
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '422': {
//             $ref: '#/components/responses/ValidationError'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/sessions': {
//       get: {
//         tags: ['Authentication'],
//         summary: 'Get active sessions',
//         description: 'Get all active sessions for current user',
//         operationId: 'getActiveSessions',
//         security: [
//           {
//             bearerAuth: []
//           }
//         ],
//         responses: {
//           '200': {
//             description: 'List of active sessions',
//             content: {
//               'application/json': {
//                 schema: {
//                   $ref: '#/components/schemas/SessionsResponse'
//                 }
//               }
//             }
//           },
//           '401': {
//             $ref: '#/components/responses/Unauthorized'
//           },
//           '500': {
//             $ref: '#/components/responses/InternalServerError'
//           }
//         }
//       }
//     },
//     '/auth/sessions/{sessionId}': {
//       delete: {
//         tags: ['Authentication'],
//         summary: 'Terminate session',
//         description: 'Terminate a specific session',
//         operationId: 'terminateSession',
//         security: [
//           {
//             bearerAuth: []
//           }
//         ],
//         parameters: [
//           {
//             name: 'sessionId',
//             in: 'path',
//             required: true,
//             schema: {
//               type: 'string',
//               format: 'uuid'
//             },
//             description: 'Session ID to terminate'
//           }