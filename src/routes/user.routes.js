// user.routes.js
const router = require('express').Router();
const auth = require('../middlewares/auth');
const { validateUpdateProfile } = require('../middlewares/validation');
const ctrl = require('../controllers/user.controller');

/**
 * @swagger
 * tags: [{ name: Users, description: User profile endpoints }]
 */

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: OK }
 *       401: { description: Unauthorized }
 */
router.get('/me', auth, ctrl.me);

/**
 * @swagger
 * /api/users/me:
 *   patch:
 *     summary: Update profile (name, address, phone)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               address: { type: string }
 *               phone: { type: string }
 *     responses:
 *       200: { description: OK }
 *       401: { description: Unauthorized }
 */
router.patch('/me', auth, validateUpdateProfile, ctrl.updateProfile);

/**
 * @swagger
 * /api/users/change-password:
 *   patch:
 *     summary: Change password
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [currentPassword, newPassword]
 *             properties:
 *               currentPassword: { type: string }
 *               newPassword: { type: string, minLength: 8 }
 *     responses:
 *       200: { description: OK }
 *       401: { description: Unauthorized }
 */
router.patch('/change-password', auth, ctrl.changePassword);

module.exports = router;
