const express = require('express');
const router = express.Router();
const ctrlTravlr = require('../controllers/travlr'); // NOTE: 'travlr' matches filename

router.get('/', ctrlTravlr.travel);

module.exports = router;
