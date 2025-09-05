import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

// Get messages for a conversation
router.get("/:conversationId", async (req, res) => {
  const { conversationId } = req.params;
  const msgs = await Message.find({ conversationId }).sort({ createdAt: 1 });
  res.json(msgs);
});

// Create/save a message
router.post("/", async (req, res) => {
  const { conversationId, sender, receiver, text } = req.body;

  const doc = new Message({
    conversationId,
    sender,
    receiver,
    text
  });

  await doc.save();
  res.json(doc);
});

export default router;
