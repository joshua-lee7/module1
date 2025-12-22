const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');
const { requireAuth } = require('../config/auth');

// AUTH
router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

// TRIPS (public GET; secured write operations)
router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(requireAuth, ctrlTrips.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(requireAuth, ctrlTrips.tripsUpdateTrip)
  .delete(requireAuth, ctrlTrips.tripsDeleteTrip);

module.exports = router;
