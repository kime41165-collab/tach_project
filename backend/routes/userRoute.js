//userRoute.js
const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');


router.get('/', userController.getAllUsers);
router.get('/:id', userController.findUserById);
router.put('/:id', userController.updateUser);

module.exports = router;