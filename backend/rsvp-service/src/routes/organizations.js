// const express = require('express');
// const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
// const { organizationService } = require('../services');

// const router = express.Router();


// /**
//  * @swagger
//  * tags:
//  *   name: Organizations
//  *   description: Organization management
//  */

// /**
//  * @swagger
//  * /organizations:
//  *   get:
//  *     summary: Get all organizations
//  *     description: Retrieve a list of all organizations (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       200:
//  *         description: Successful operation
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   type: array
//  *                   items:
//  *                     $ref: '#/components/schemas/Organization'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}:
//  *   get:
//  *     summary: Get organization by slug
//  *     description: Retrieve a specific organization by its slug
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     responses:
//  *       200:
//  *         description: Successful operation
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Organization'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */

// /**
//  * @swagger
//  * /organizations:
//  *   post:
//  *     summary: Create a new organization
//  *     description: Create a new organization (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - name
//  *               - slug
//  *               - email
//  *             properties:
//  *               name:
//  *                 type: string
//  *                 example: Acme Events
//  *               slug:
//  *                 type: string
//  *                 example: acme-events
//  *               email:
//  *                 type: string
//  *                 format: email
//  *                 example: info@acmeevents.com
//  *               phone:
//  *                 type: string
//  *                 example: +23480123456789
//  *               website:
//  *                 type: string
//  *                 example: https://acmeevents.com
//  *               logoUrl:
//  *                 type: string
//  *                 example: https://acmeevents.com/logo.png
//  *               isActive:
//  *                 type: boolean
//  *                 example: true
//  *               defaultThemeSettings:
//  *                 type: object
//  *                 example:
//  *                   primaryColor: '#3f51b5'
//  *                   secondaryColor: '#f50057'
//  *                   fontFamily: 'Roboto'
//  *               settings:
//  *                 type: object
//  *                 example:
//  *                   emailNotifications: true
//  *                   language: 'en'
//  *               plan:
//  *                 type: string
//  *                 example: premium
//  *               planLimits:
//  *                 type: object
//  *                 example:
//  *                   maxEvents: 10
//  *                   maxGuestsPerEvent: 500
//  *     responses:
//  *       201:
//  *         description: Organization created successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Organization'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       409:
//  *         description: Organization with this slug already exists
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/Error'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}:
//  *   put:
//  *     summary: Update an organization
//  *     description: Update an organization (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               name:
//  *                 type: string
//  *                 example: Acme Events Updated
//  *               email:
//  *                 type: string
//  *                 format: email
//  *                 example: info@acmeevents.com
//  *               phone:
//  *                 type: string
//  *                 example: +23480123456789
//  *               website:
//  *                 type: string
//  *                 example: https://acmeevents.com
//  *               logoUrl:
//  *                 type: string
//  *                 example: https://acmeevents.com/logo.png
//  *               isActive:
//  *                 type: boolean
//  *                 example: true
//  *     responses:
//  *       200:
//  *         description: Organization updated successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Organization'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/settings:
//  *   patch:
//  *     summary: Update organization settings
//  *     description: Update organization settings (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               emailNotifications:
//  *                 type: boolean
//  *                 example: true
//  *               smsNotifications:
//  *                 type: boolean
//  *                 example: false
//  *               language:
//  *                 type: string
//  *                 example: en
//  *               timeFormat:
//  *                 type: string
//  *                 enum: [12h, 24h]
//  *                 example: 12h
//  *               dateFormat:
//  *                 type: string
//  *                 example: MM/DD/YYYY
//  *               customDomain:
//  *                 type: string
//  *                 example: events.mycustomdomain.com
//  *               privacySettings:
//  *                 type: object
//  *                 example:
//  *                   cookieConsent: true
//  *                   dataRetention: 90
//  *     responses:
//  *       200:
//  *         description: Settings updated successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Organization'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/theme:
//  *   patch:
//  *     summary: Update organization theme settings
//  *     description: Update organization theme settings (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               primaryColor:
//  *                 type: string
//  *                 example: '#3f51b5'
//  *               secondaryColor:
//  *                 type: string
//  *                 example: '#f50057'
//  *               accentColor:
//  *                 type: string
//  *                 example: '#ff4081'
//  *               fontFamily:
//  *                 type: string
//  *                 example: Roboto
//  *               headerStyle:
//  *                 type: string
//  *                 example: standard
//  *               buttonStyle:
//  *                 type: string
//  *                 example: rounded
//  *               customCss:
//  *                 type: string
//  *                 example: '.custom-class { color: red; }'
//  *     responses:
//  *       200:
//  *         description: Theme settings updated successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Organization'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}:
//  *   delete:
//  *     summary: Delete an organization
//  *     description: Delete an organization (admin only)
//  *     tags: [Organizations]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     responses:
//  *       200:
//  *         description: Organization deleted successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   type: null
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */

// /**
//  * @route   GET /api/v1/organizations
//  * @desc    Get all organizations
//  * @access  Admin only
//  */
// router.get('/',
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only middleware
//       const organizations = await organizationService.findAll();
      
//       res.json({
//         status: 'success',
//         data: organizations
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   GET /api/v1/organizations/:organizationSlug
//  * @desc    Get organization by slug
//  * @access  Private
//  */
// router.get('/:organizationSlug',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Organization is already loaded in the tenant middleware
//       res.json({
//         status: 'success',
//         data: req.organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   POST /api/v1/organizations
//  * @desc    Create a new organization
//  * @access  Admin only
//  */
// router.post('/',
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only middleware
//       const organization = await organizationService.create(req.body);
      
//       res.status(201).json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PUT /api/v1/organizations/:organizationSlug
//  * @desc    Update an organization
//  * @access  Private (organization admin only)
//  */
// router.put('/:organizationSlug',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only check for this organization
//       const organization = await organizationService.update(req.organization.id, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PATCH /api/v1/organizations/:organizationSlug/settings
//  * @desc    Update organization settings
//  * @access  Private (organization admin only)
//  */
// router.patch('/:organizationSlug/settings',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only check for this organization
//       const organization = await organizationService.updateSettings(req.organization.id, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PATCH /api/v1/organizations/:organizationSlug/theme
//  * @desc    Update organization theme settings
//  * @access  Private (organization admin only)
//  */
// router.patch('/:organizationSlug/theme',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only check for this organization
//       const organization = await organizationService.updateThemeSettings(req.organization.id, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   DELETE /api/v1/organizations/:organizationSlug
//  * @desc    Delete an organization
//  * @access  Admin only
//  */
// router.delete('/:organizationSlug',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // TODO: Add admin-only middleware
//       await organizationService.delete(req.organization.id);
      
//       res.json({
//         status: 'success',
//         data: null
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// module.exports = router;


// src/routes/organizations.js
const express = require('express');
const organizationController = require('../controllers/organizationController');
const validate = require('../middleware/validationMiddleware');
const { verifyAuth, verifyAdmin } = require('../middleware/authMiddleware');
// const { verifyAdmin } = require('../middleware/adminMiddleware');
const { 
  createOrganizationSchema, 
  updateOrganizationSchema, 
  organizationSettingsSchema, 
  organizationThemeSettingsSchema, 
  organizationFilterSchema 
} = require('../validation/organizationValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Organizations
 *   description: Organization management
 */

/**
 * @swagger
 * /api/v1/organizations:
 *   get:
 *     summary: List organizations
 *     description: Retrieve a list of organizations with pagination and filtering. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter by organization name (partial match)
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *       - in: query
 *         name: plan
 *         schema:
 *           type: string
 *         description: Filter by subscription plan
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Field to sort by
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: asc
 *         description: Sort order
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Organization'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     totalItems:
 *                       type: integer
 *                       example: 25
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *                     hasNextPage:
 *                       type: boolean
 *                       example: true
 *                     hasPreviousPage:
 *                       type: boolean
 *                       example: false
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get('/',
  verifyAuth(),
  verifyAdmin(),
  validate(organizationFilterSchema, 'query'),
  organizationController.listOrganizations
);

/**
 * @swagger
 * /api/v1/organizations/{organizationId}:
 *   get:
 *     summary: Get organization by ID
 *     description: Retrieve a specific organization by its ID. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the organization
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:organizationId',
  verifyAuth(),
  verifyAdmin(),
  organizationController.getOrganizationById
);

/**
 * @swagger
 * /api/v1/organizations/slug/{organizationSlug}:
 *   get:
 *     summary: Get organization by slug
 *     description: Retrieve a specific organization by its slug.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the organization
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/slug/:organizationSlug',
  verifyAuth(),
  organizationController.getOrganizationBySlug
);

/**
 * @swagger
 * /api/v1/organizations:
 *   post:
 *     summary: Create a new organization
 *     description: Create a new organization. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - slug
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *                 example: Acme Corporation
 *               slug:
 *                 type: string
 *                 pattern: ^[a-z0-9-]+$
 *                 maxLength: 50
 *                 example: acme-corp
 *               email:
 *                 type: string
 *                 format: email
 *                 example: info@acmecorp.com
 *               phone:
 *                 type: string
 *                 example: +1234567890
 *               website:
 *                 type: string
 *                 format: uri
 *                 example: https://www.acmecorp.com
 *               logoUrl:
 *                 type: string
 *                 format: uri
 *                 example: https://www.acmecorp.com/logo.png
 *               isActive:
 *                 type: boolean
 *                 default: true
 *               defaultThemeSettings:
 *                 type: object
 *                 example:
 *                   primaryColor: "#1a73e8"
 *                   fontFamily: "Roboto, sans-serif"
 *                   buttonStyle: "rounded"
 *               settings:
 *                 type: object
 *                 example:
 *                   emailNotifications: true
 *                   language: "en"
 *               plan:
 *                 type: string
 *                 example: premium
 *     responses:
 *       201:
 *         description: Organization created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         description: Organization with this slug already exists
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/',
  verifyAuth(),
  verifyAdmin(),
  validate(createOrganizationSchema),
  organizationController.createOrganization
);

/**
 * @swagger
 * /api/v1/organizations/{organizationId}:
 *   put:
 *     summary: Update an organization
 *     description: Update an existing organization's details. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the organization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *                 example: Acme Corporation Updated
 *               email:
 *                 type: string
 *                 format: email
 *                 example: newemail@acmecorp.com
 *               phone:
 *                 type: string
 *                 example: +1987654321
 *               website:
 *                 type: string
 *                 format: uri
 *                 example: https://www.acmecorp-updated.com
 *               logoUrl:
 *                 type: string
 *                 format: uri
 *                 example: https://www.acmecorp.com/new-logo.png
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Organization updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.put('/:organizationId',
  verifyAuth(),
  verifyAdmin(),
  validate(updateOrganizationSchema),
  organizationController.updateOrganization
);

/**
 * @swagger
 * /api/v1/organizations/{organizationId}/settings:
 *   patch:
 *     summary: Update organization settings
 *     description: Update specific settings for an organization. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the organization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               emailNotifications:
 *                 type: boolean
 *                 example: true
 *               smsNotifications:
 *                 type: boolean
 *                 example: false
 *               language:
 *                 type: string
 *                 example: en-US
 *               timeFormat:
 *                 type: string
 *                 enum: [12h, 24h]
 *                 example: 24h
 *               dateFormat:
 *                 type: string
 *                 example: DD/MM/YYYY
 *               customDomain:
 *                 type: string
 *                 example: events.acmecorp.com
 *               privacySettings:
 *                 type: object
 *                 example:
 *                   showGuestList: false
 *                   allowPublicRSVP: true
 *     responses:
 *       200:
 *         description: Settings updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.patch('/:organizationId/settings',
  verifyAuth(),
  verifyAdmin(),
  validate(organizationSettingsSchema),
  organizationController.updateOrganizationSettings
);

/**
 * @swagger
 * /api/v1/organizations/{organizationId}/theme:
 *   patch:
 *     summary: Update organization theme settings
 *     description: Update theme settings for an organization. Requires admin privileges.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the organization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               primaryColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
 *                 example: "#1a73e8"
 *               secondaryColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
 *                 example: "#34a853"
 *               accentColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
 *                 example: "#ea4335"
 *               fontFamily:
 *                 type: string
 *                 example: "Roboto, sans-serif"
 *               headerStyle:
 *                 type: string
 *                 example: "centered"
 *               buttonStyle:
 *                 type: string
 *                 example: "rounded"
 *               customCss:
 *                 type: string
 *                 example: ".custom-class { color: blue; }"
 *     responses:
 *       200:
 *         description: Theme settings updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Organization'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.patch('/:organizationId/theme',
  verifyAuth(),
  verifyAdmin(),
  validate(organizationThemeSettingsSchema),
  organizationController.updateOrganizationThemeSettings
);

/**
 * @swagger
 * /api/v1/organizations/{organizationId}:
 *   delete:
 *     summary: Delete an organization
 *     description: Soft delete an organization (admin only)
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the organization
 *     responses:
 *       200:
 *         description: Organization deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: null
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.delete('/:organizationId',
  verifyAuth(),
  verifyAdmin(),
  organizationController.deleteOrganization
);

/**
 * @swagger
 * components:
 *   schemas:
 *     Organization:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier for the organization
 *         name:
 *           type: string
 *           description: Organization name
 *         slug:
 *           type: string
 *           description: URL-friendly identifier
 *         email:
 *           type: string
 *           format: email
 *           description: Primary contact email
 *         phone:
 *           type: string
 *           description: Contact phone number
 *         website:
 *           type: string
 *           format: uri
 *           description: Organization website
 *         logoUrl:
 *           type: string
 *           format: uri
 *           description: URL to the organization logo
 *         isActive:
 *           type: boolean
 *           description: Whether the organization is active
 *         defaultThemeSettings:
 *           type: object
 *           properties:
 *             primaryColor:
 *               type: string
 *               description: Primary color for UI elements
 *             secondaryColor:
 *               type: string
 *               description: Secondary color for UI elements
 *             accentColor:
 *               type: string
 *               description: Accent color for highlights
 *             fontFamily:
 *               type: string
 *               description: Font family for text
 *             headerStyle:
 *               type: string
 *               description: Style for header elements
 *             buttonStyle:
 *               type: string
 *               description: Style for buttons
 *             customCss:
 *               type: string
 *               description: Custom CSS rules
 *         settings:
 *           type: object
 *           properties:
 *             emailNotifications:
 *               type: boolean
 *               description: Enable email notifications
 *             smsNotifications:
 *               type: boolean
 *               description: Enable SMS notifications
 *             language:
 *               type: string
 *               description: Default language
 *             timeFormat:
 *               type: string
 *               description: Time format (12h/24h)
 *             dateFormat:
 *               type: string
 *               description: Date format
 *             customDomain:
 *               type: string
 *               description: Custom domain for organization
 *             privacySettings:
 *               type: object
 *               description: Privacy-related settings
 *         plan:
 *           type: string
 *           description: Subscription plan
 *         planLimits:
 *           type: object
 *           properties:
 *             maxEvents:
 *               type: integer
 *               description: Maximum number of events allowed
 *             maxGuestsPerEvent:
 *               type: integer
 *               description: Maximum guests per event
 *             maxFileStorage:
 *               type: integer
 *               description: Maximum file storage in MB
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *               description: Features available in this plan
 *         subscriptionStatus:
 *           type: string
 *           enum: [active, past_due, canceled, trialing]
 *           description: Status of the subscription
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 *       example:
 *         id: "123e4567-e89b-12d3-a456-426614174000"
 *         name: "Acme Corporation"
 *         slug: "acme-corp"
 *         email: "info@acmecorp.com"
 *         phone: "+1234567890"
 *         website: "https://www.acmecorp.com"
 *         logoUrl: "https://www.acmecorp.com/logo.png"
 *         isActive: true
 *         defaultThemeSettings:
 *           primaryColor: "#1a73e8"
 *           secondaryColor: "#34a853"
 *           accentColor: "#ea4335"
 *           fontFamily: "Roboto, sans-serif"
 *           buttonStyle: "rounded"
 *           headerStyle: "centered"
 *         settings:
 *           emailNotifications: true
 *           smsNotifications: false
 *           language: "en-US"
 *           timeFormat: "12h"
 *           dateFormat: "MM/DD/YYYY"
 *           customDomain: "events.acmecorp.com"
 *           privacySettings:
 *             showGuestList: false
 *             allowPublicRSVP: true
 *         plan: "premium"
 *         planLimits:
 *           maxEvents: 50
 *           maxGuestsPerEvent: 500
 *           maxFileStorage: 5000
 *           features: ["all"]
 *         subscriptionStatus: "active"
 *         createdAt: "2023-01-01T00:00:00Z"
 *         updatedAt: "2023-01-15T00:00:00Z"
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   responses:
 *     BadRequest:
 *       description: Bad request error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Bad request
 *     Unauthorized:
 *       description: Authentication error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Unauthorized
 *     Forbidden:
 *       description: Permission error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Forbidden
 *     NotFound:
 *       description: Resource not found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Resource not found
 *     ValidationError:
 *       description: Validation error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Validation error
 *               errors:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     field:
 *                       type: string
 *                       example: email
 *                     message:
 *                       type: string
 *                       example: must be a valid email
 */

module.exports = router;