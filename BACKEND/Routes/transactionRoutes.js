const express = require("express");
const {
  addTransaction,
  getAllTransaction,
  editTransaction,
  deleteTransaction,
} = require('../Controllers/transactionController');
const authenticateJWT = require("../Utilities/auth");  // <-- your middleware

//router object
const router = express.Router();

//routes (all protected now)
router.post("/add-trans", authenticateJWT, addTransaction);
router.post("/edit-trans", authenticateJWT, editTransaction);
router.post("/delete-trans", authenticateJWT, deleteTransaction);
router.post("/get-trans", authenticateJWT, getAllTransaction);

module.exports = router;
