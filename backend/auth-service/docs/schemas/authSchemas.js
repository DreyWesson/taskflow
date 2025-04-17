// /**
//  * Authentication related schemas
//  */
// module.exports = {
//     // Authentication schemas
//     Register: {
//       type: 'object',
//       required: ['email', 'password', 'confirmPassword', 'firstName', 'lastName'],
//       properties: {
//         email: {
//           type: 'string',
//           format: 'email',
//           description: 'User email address'
//         },
//         password: {
//           type: 'string',
//           format: 'password',
//           description: 'User password'
//         },
//         confirmPassword: {
//           type: 'string',
//           format: 'password',
//           description: 'Password confirmation (must match password)'
//         },
//         firstName: {
//           type: 'string',
//           description: 'User first name'
//         },
//         lastName: {
//           type: 'string',
//           description: 'User last name'
//         }
//       }
//     },
//     Login: {
//       type: 'object',
//       required: ['email', 'password'],
//       properties: {
//         email: {
//           type: 'string',
//           format: 'email',
//           description: 'User email address'
//         },
//         password: {
//           type: 'string',
//           format: 'password',
//           description: 'User password'
//         },
//         rememberMe: {
//           type: 'boolean',
//           description: 'Whether to extend the session duration'
//         }
//       }
//     },
//     RefreshToken: {
//       type: 'object',
//       required: ['refreshToken'],
//       properties: {
//         refreshToken: {
//           type: 'string',
//           description: 'Refresh token to get new access token'
//         }
//       }
//     },
//     Logout: {
//       type: 'object',
//       properties: {
//         refreshToken: {
//           type: 'string',
//           description: 'Refresh token to revoke (required if not using HTTP-only cookies)'
//         },
//         allDevices: {
//           type: 'boolean',
//           description: 'Whether to log out from all devices'
//         }
//       }
//     },
//     VerifyEmail: {
//       type: 'object',
//       required: ['token'],
//       properties: {
//         token: {
//           type: 'string',
//           description: 'Email verification token'
//         }
//       }
//     },
//     ResendVerification: {
//       type: 'object',
//       required: ['email'],
//       properties: {
//         email: {
//           type: 'string',
//           format: 'email',
//           description: 'User email address'
//         }
//       }
//     },
//     ForgotPassword: {
//       type: 'object',
//       required: ['email'],
//       properties: {
//         email: {
//           type: 'string',
//           format: 'email',
//           description: 'User email address'
//         }
//       }
//     },
//     ResetPassword: {
//       type: 'object',
//       required: ['token', 'password', 'confirmPassword'],
//       properties: {
//         token: {
//           type: 'string',
//           description: 'Password reset token'
//         },
//         password: {
//           type: 'string',
//           format: 'password',
//           description: 'New password'
//         },
//         confirmPassword: {
//           type: 'string',
//           format: 'password',
//           description: 'New password confirmation'
//         }
//       }
//     },
//     ChangePassword: {
//       type: 'object',
//       required: ['currentPassword', 'newPassword', 'confirmPassword'],
//       properties: {
//         currentPassword: {
//           type: 'string',
//           format: 'password',
//           description: 'Current password'
//         },
//         newPassword: {
//           type: 'string',
//           format: 'password',
//           description: 'New password'
//         },
//         confirmPassword: {
//           type: 'string',
//           format: 'password',
//           description: 'New password confirmation'
//         }
//       }
//     },
//     LoginResponse: {
//       type: 'object',
//       properties: {
//         success: {
//           type: 'boolean',
//           example: true,
//           description: 'Whether the operation was successful'
//         },
//         message: {
//           type: 'string',
//           description: 'Success message'
//         },
//         user: {
//           $ref: '#/components/schemas/User'
//         },
//         tokens: {
//           type: 'object',
//           properties: {
//             accessToken: {
//               type: 'string',
//               description: 'JWT access token'
//             },
//             refreshToken: {
//               type: 'string',
//               description: 'Refresh token (only included if not using HTTP-only cookies)'
//             }
//         }
//       }
//     },
//     LoginMfaRequiredResponse: {
//       type: 'object',
//       properties: {
//         success: {
//           type: 'boolean',
//           example: true,
//           description: 'Whether the operation was successful'
//         },
//         message: {
//           type: 'string',
//           example: 'MFA verification required',
//           description: 'Success message'
//         },
//         requiresMfa: {
//           type: 'boolean',
//           example: true,
//           description: 'Indicates MFA verification is needed'
//         },
//         userId: {
//           type: 'string',
//           format: 'uuid',
//           description: 'User ID to use for MFA verification'
//         }
//       }
//     },
//     TokenRefreshResponse: {
//       type: 'object',
//       properties: {
//         success: {
//           type: 'boolean',
//           example: true,
//           description: 'Whether the operation was successful'
//         },
//         message: {
//           type: 'string',
//           description: 'Success message'
//         },
//         tokens: {
//           type: 'object',
//           properties: {
//             accessToken: {
//               type: 'string',
//               description: 'New JWT access token'
//             },
//             refreshToken: {
//               type: 'string',
//               description: 'New refresh token (only included if not using HTTP-only cookies)'
//             }
//           }
//         }
//       }
//     },
//     RegisterSuccessResponse: {
//       type: 'object',
//       properties: {
//         success: {
//           type: 'boolean',
//           example: true,
//           description: 'Whether the operation was successful'
//         },
//         message: {
//           type: 'string',
//           description: 'Success message'
//         },
//         requireEmailVerification: {
//           type: 'boolean',
//           description: 'Whether email verification is required'
//         },
//         user: {
//           type: 'object',
//           properties: {
//             id: {
//               type: 'string',
//               format: 'uuid',
//               description: 'User ID'
//             },
//             email: {
//               type: 'string',
//               format: 'email',
//               description: 'User email'
//             },
//             firstName: {
//               type: 'string',
//               description: 'User first name'
//             },
//             lastName: {
//               type: 'string',
//               description: 'User last name'
//             },
//             isEmailVerified: {
//               type: 'boolean',
//               description: 'Whether email is verified'
//             }
//           }
//         }
//       }
//     }