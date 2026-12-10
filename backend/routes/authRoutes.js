const express = require("express");
const passport = require("../config/passport");
const authController = require("../controllers/authController");

const router = express.Router();

router.get("/github", passport.authenticate("github"));

router.get("/github/callback", passport.authenticate("github", {failureRedirect: process.env.FRONTEND_URL}), (req, res)=> {
    res.redirect(`${process.env.FRONTEND_URL}/myMeals`);}
);

router.get("/user", authController.getCurrentUser);

router.post("/logout", authController.logout);

module.exports = router;

