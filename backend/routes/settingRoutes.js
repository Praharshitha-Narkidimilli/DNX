import express from "express";
import Settings from "../models/Settings.js";

const router = express.Router();

// Save settings
router.post("/", async (req, res) => {
  try {
    const { language, timezone, timeFormat, notifications } = req.body;

    // overwrite or create new
    let settings = await Settings.findOne();
    if (settings) {
      settings.language = language;
      settings.timezone = timezone;
      settings.timeFormat = timeFormat;
      settings.notifications = notifications;
    } else {
      settings = new Settings({
        language,
        timezone,
        timeFormat,
        notifications,
      });
    }

    await settings.save();
    res.status(201).json(settings);
  } catch (error) {
    console.error("Error saving settings:", error);
    res.status(500).json({ message: error.message });
  }
});

// Get settings
router.get("/", async (req, res) => {
  try {
    const settings = await Settings.findOne();
    res.json(settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
