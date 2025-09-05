import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import messageRoutes from "./routes/message.js";
import dotenv from "dotenv";
import settingRoutes from "./routes/settingRoutes.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => res.send("MERN Ready Backend"));
app.use("/api/messages", messageRoutes);
app.use("/api/settings", settingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// // import express from "express";
// // import cors from "cors";
// // import dotenv from "dotenv";
// // import connectDB from "./config/db.js";
// // import messageRoutes from "./routes/message.js";
// // import conversationRoutes from "./routes/conversation.js";

// // dotenv.config();

// // const app = express();

// // // Connect to MongoDB
// // connectDB();

// // // Middleware
// // app.use(cors());
// // app.use(express.json());

// // // Test route
// // app.get("/", (req, res) => res.send("MERN Ready Backend"));

// // // API routes
// // app.use("/api/messages", messageRoutes);
// // app.use("/api/conversations", conversationRoutes);

// // // Start server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`Server running on port ${PORT}`);
// // });


// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import mongoose from "mongoose";

// // Routes
// import userRoutes from "./routes/user.js";
// import messageRoutes from "./routes/message.js";
// import conversationRoutes from "./routes/conversation.js";

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // MongoDB Connection
// mongoose
//   .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/chatapp", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("MongoDB Error:", err));

// // Test Route
// app.get("/", (req, res) => res.send("🚀 MERN Chat Backend Running"));

// // API Routes
// app.use("/api/users", userRoutes);
// app.use("/api/messages", messageRoutes);
// app.use("/api/conversations", conversationRoutes);

// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });
