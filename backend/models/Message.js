import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  conversationId: { type: String, index: true },
  sender: String,
  receiver: String,
  text: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Message", messageSchema);
