const express = require('express');
const { createUser, getAllUsers, getUserById } = require('../controllers/userController');

const router = express.Router();

// User routes
router.post('/', createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);

module.exports = router;
