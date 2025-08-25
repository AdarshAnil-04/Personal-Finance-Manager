
const express = require('express');
const router = express.Router();
const authenticateJWT = require('../Utilities/auth');

router.get('/data', authenticateJWT, (req,res) => {
    res.json({ message: 'This data is protected', userId: req.user.userId });
});

module.exports = router;