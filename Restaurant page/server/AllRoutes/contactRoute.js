const express = require("express");
const { createContact } = require("../AllController/contactController");

const router = express.Router();

// POST /api/contact
router.post("/contact", createContact);

module.exports = router;
