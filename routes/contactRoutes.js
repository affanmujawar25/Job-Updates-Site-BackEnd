const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const auth = require('../middlewares/auth');

router.post('/', contactController.createContact);
router.get('/', auth.authenticate, contactController.getAllContacts);

module.exports = router;