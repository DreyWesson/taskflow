const express = require('express');
const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { organizationService } = require('../services');

const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Organizations
 *   description: Organization management
 */

/**
 * @swagger
 * /organizations:
 *   get:
 *     summary: Get all organizations
 *     description: Retrieve a list of all organizations (admin only)
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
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
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */

/**
 * @swagger
 * /organizations/{organizationSlug}:
 *   get:
 *     summary: Get organization by slug
 *     description: Retrieve a specific organization by its slug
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
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /organizations:
 *   post:
 *     summary: Create a new organization
 *     description: Create a new organization (admin only)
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
 *                 example: Acme Events
 *               slug:
 *                 type: string
 *                 example: acme-events
 *               email:
 *                 type: string
 *                 format: email
 *                 example: info@acmeevents.com
 *               phone:
 *                 type: string
 *                 example: +23480123456789
 *               website:
 *                 type: string
 *                 example: https://acmeevents.com
 *               logoUrl:
 *                 type: string
 *                 example: https://acmeevents.com/logo.png
 *               isActive:
 *                 type: boolean
 *                 example: true
 *               defaultThemeSettings:
 *                 type: object
 *                 example:
 *                   primaryColor: '#3f51b5'
 *                   secondaryColor: '#f50057'
 *                   fontFamily: 'Roboto'
 *               settings:
 *                 type: object
 *                 example:
 *                   emailNotifications: true
 *                   language: 'en'
 *               plan:
 *                 type: string
 *                 example: premium
 *               planLimits:
 *                 type: object
 *                 example:
 *                   maxEvents: 10
 *                   maxGuestsPerEvent: 500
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
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */

/**
 * @swagger
 * /organizations/{organizationSlug}:
 *   put:
 *     summary: Update an organization
 *     description: Update an organization (admin only)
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Acme Events Updated
 *               email:
 *                 type: string
 *                 format: email
 *                 example: info@acmeevents.com
 *               phone:
 *                 type: string
 *                 example: +23480123456789
 *               website:
 *                 type: string
 *                 example: https://acmeevents.com
 *               logoUrl:
 *                 type: string
 *                 example: https://acmeevents.com/logo.png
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

/**
 * @swagger
 * /organizations/{organizationSlug}/settings:
 *   patch:
 *     summary: Update organization settings
 *     description: Update organization settings (admin only)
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
 *                 example: en
 *               timeFormat:
 *                 type: string
 *                 enum: [12h, 24h]
 *                 example: 12h
 *               dateFormat:
 *                 type: string
 *                 example: MM/DD/YYYY
 *               customDomain:
 *                 type: string
 *                 example: events.mycustomdomain.com
 *               privacySettings:
 *                 type: object
 *                 example:
 *                   cookieConsent: true
 *                   dataRetention: 90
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

/**
 * @swagger
 * /organizations/{organizationSlug}/theme:
 *   patch:
 *     summary: Update organization theme settings
 *     description: Update organization theme settings (admin only)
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               primaryColor:
 *                 type: string
 *                 example: '#3f51b5'
 *               secondaryColor:
 *                 type: string
 *                 example: '#f50057'
 *               accentColor:
 *                 type: string
 *                 example: '#ff4081'
 *               fontFamily:
 *                 type: string
 *                 example: Roboto
 *               headerStyle:
 *                 type: string
 *                 example: standard
 *               buttonStyle:
 *                 type: string
 *                 example: rounded
 *               customCss:
 *                 type: string
 *                 example: '.custom-class { color: red; }'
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

/**
 * @swagger
 * /organizations/{organizationSlug}:
 *   delete:
 *     summary: Delete an organization
 *     description: Delete an organization (admin only)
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

/**
 * @route   GET /api/v1/organizations
 * @desc    Get all organizations
 * @access  Admin only
 */
router.get('/',
  async (req, res, next) => {
    try {
      // TODO: Add admin-only middleware
      const organizations = await organizationService.findAll();
      
      res.json({
        status: 'success',
        data: organizations
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug
 * @desc    Get organization by slug
 * @access  Private
 */
router.get('/:organizationSlug',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Organization is already loaded in the tenant middleware
      res.json({
        status: 'success',
        data: req.organization
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations
 * @desc    Create a new organization
 * @access  Admin only
 */
router.post('/',
  async (req, res, next) => {
    try {
      // TODO: Add admin-only middleware
      const organization = await organizationService.create(req.body);
      
      res.status(201).json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   PUT /api/v1/organizations/:organizationSlug
 * @desc    Update an organization
 * @access  Private (organization admin only)
 */
router.put('/:organizationSlug',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // TODO: Add admin-only check for this organization
      const organization = await organizationService.update(req.organization.id, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   PATCH /api/v1/organizations/:organizationSlug/settings
 * @desc    Update organization settings
 * @access  Private (organization admin only)
 */
router.patch('/:organizationSlug/settings',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // TODO: Add admin-only check for this organization
      const organization = await organizationService.updateSettings(req.organization.id, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   PATCH /api/v1/organizations/:organizationSlug/theme
 * @desc    Update organization theme settings
 * @access  Private (organization admin only)
 */
router.patch('/:organizationSlug/theme',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // TODO: Add admin-only check for this organization
      const organization = await organizationService.updateThemeSettings(req.organization.id, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   DELETE /api/v1/organizations/:organizationSlug
 * @desc    Delete an organization
 * @access  Admin only
 */
router.delete('/:organizationSlug',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // TODO: Add admin-only middleware
      await organizationService.delete(req.organization.id);
      
      res.json({
        status: 'success',
        data: null
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;