const express = require("express");
const router = express.Router();
const {
  register,
  login,
  profile,
  getAllUser,
} = require("../controllers/userController");
// const { protect } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.get("/getAllUser", getAllUser);
router.get("/profile", profile);

module.exports = router;
