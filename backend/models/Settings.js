import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
  language: { type: String, default: "English (Default)" },
  timezone: { type: String, default: "IST" },
  timeFormat: { type: String, default: "24" },
  notifications: {
    msg: { type: Boolean, default: true },
    taskUpdate: { type: Boolean, default: false },
    taskDeadline: { type: Boolean, default: true },
    mentorHelp: { type: Boolean, default: false },
  },
});

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
