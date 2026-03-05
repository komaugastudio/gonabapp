const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');
const auth = require('../middleware/auth');

// Public routes
router.get('/available-drivers', rideController.getAvailableDrivers);

// Protected routes (Customer)
router.post('/request', auth, rideController.requestRide);
router.get('/my-rides', auth, rideController.getUserRides);
router.get('/:rideId', auth, rideController.getRideDetails);
router.put('/:rideId/cancel', auth, rideController.cancelRide);

// Protected routes (Driver)
router.put('/:rideId/accept', auth, rideController.acceptRide);
router.put('/:rideId/complete', auth, rideController.completeRide);

module.exports = router;
