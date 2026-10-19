const express = require("express");
const jwt = require("jsonwebtoken");
const profileRouter = express.Router();
const User = require("../models/user");
const { userAuth } = require("../middlewares/auth");
const { validateProfileEditData } = require("../utils/validation");

//viewProfile
profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const { user } = req;

    if (user) {
      res.send(user);
    } else {
      throw Error("Profile not found");
    }
  } catch (error) {
    res.status(400).send("Error", error.message);
  }
});

//editProfile
profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;

    if (!validateProfileEditData(req)) {
      throw new Error("Can't edit profile");
    } else {
      Object.keys(req.body).forEach(
        (key) => (loggedInUser[key] = req?.body?.[key]),
      );
      await loggedInUser.save();
      res.json({
        message: `${loggedInUser?.firstName} , your profile has been updated successfully!`,
        loggedInUser,
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message, error });
  }
});



module.exports = profileRouter;
