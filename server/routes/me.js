const express = require("express");
const router = express.Router();
const User = require("../models/user");

router.get("/", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const user = await User.findById(req.session.userId).select("-password");
    res.json(user);
  } catch (err) {
    console.error("GET PROFILE ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

router.put("/", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.session.userId,
      {
        name: req.body.name,
        about: req.body.about,
        skills: req.body.skills,
        image: req.body.image,
      },
      { new: true, runValidators: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (err) {
    console.error("PROFILE UPDATE ERROR:", err);
    res.status(500).json({
      message: "Could not update profile",
      error: err.message,
    });
  }
});

module.exports = router;