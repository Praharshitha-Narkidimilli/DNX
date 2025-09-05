import connectDB from "./config/db.js";
import Message from "./models/Message.js";
import User from "./models/User.js";

const run = async () => {
  await connectDB();
  await Message.deleteMany({});
  await User.deleteMany({});

  const users = [
    { name: "Angelie Crison", email: "angelie@example.com", avatar: "" },
    { name: "Jakob Saris", email: "jakob@example.com", avatar: "" },
    { name: "Praharshitha", email: "Praharshitha@example.com", avatar: "" },
    { name: "Harshi", email: "Harshi@example.com", avatar: "" },
    { name: "Alice", email: "Alice@example.com", avatar: "" },
    { name: "Bob", email: "Bob@example.com", avatar: "" }
  ];
  await User.insertMany(users);

  const messages = [
    { sender: "Angelie Crison", receiver: "You", text: "Yes sure, Any problem with your assignment?" },
    { sender: "You", receiver: "Angelie Crison", text: "Morning Angelie, I have a question about My Task" },
    { sender: "Angelie Crison", receiver: "You", text: "No plugins. You just have to make it smaller according to the size of the phone." },
     { sender: "Praharshitha", receiver: "You", text: "Hellooo" },
      { sender: "Harshi", receiver: "You", text: "No plugins. You just have to make it smaller according to the size of the phone." },
       { sender: "Alice", receiver: "You", text: "No plugins. You just have to make it smaller according to the size of the phone." }
  ];
  await Message.insertMany(messages);
  console.log("Seed done");
  process.exit();
};

run().catch(err => { console.error(err); process.exit(1); });
