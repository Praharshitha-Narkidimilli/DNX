import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar.jsx";

export default function MessagePage() {
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [newMsg, setNewMsg] = useState("");

  const currentUser = "me"; // replace with logged-in user id/name

  const sampleConversations = [
    {
      id: 1,
      name: "Angelic Crison",
      lastMsg: "Thank you very much. I might ask more questions.",
      avatar: "https://i.pravatar.cc/40?img=36",
      time: "1m ago",
    },
    {
      id: 2,
      name: "Jakob Seris",
      lastMsg: "Sure, let me send it to you...",
      avatar: "https://i.pravatar.cc/40?img=38",
      time: "2m ago",
    },
    {
      id: 3,
      name: "Alice",
      lastMsg: "Sure...",
      avatar: "https://i.pravatar.cc/40?img=39",
      time: "2m ago",
    },
    {
      id: 4,
      name: "Praharshitha",
      lastMsg: "Okay I do it..",
      avatar: "https://i.pravatar.cc/40?img=40",
      time: "2m ago",
    },
    {
      id: 5,
      name: "Alice",
      lastMsg: "Sure, let me send it to you...",
      avatar: "https://i.pravatar.cc/40?img=41",
      time: "2m ago",
    },
    {
      id: 6,
      name: "Bob",
      lastMsg: "Sure, let me send it to you...",
      avatar: "https://i.pravatar.cc/40?img=42",
      time: "2m ago",
    },
  ];

  const sampleMessages = [
    {
      sender: "other",
      text: "Morning Angela, I have a question about My Task",
      time: "11:52 AM",
      date: new Date(),
    },
    {
      sender: "me",
      text: "Yes sure. Any problem with your assignment?",
      time: "11:53 AM",
      date: new Date(),
    },
  ];

  // Load conversations
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/conversations")
      .then((res) => {
        if (res.data.length > 0) {
          setConversations(res.data);
        } else {
          setConversations(sampleConversations);
        }
      })
      .catch((err) => {
        console.error("Backend not available, using sample data", err);
        setConversations(sampleConversations);
      });
  }, []);

  // Load messages
  useEffect(() => {
    if (selectedConv) {
      axios
        .get(`http://localhost:5000/api/messages/${selectedConv.id}`)
        .then((res) => {
          if (res.data.length > 0) {
            setMessages(res.data);
          } else {
            setMessages(sampleMessages);
          }
        })
        .catch((err) => {
          console.error("Backend not available, using sample messages", err);
          setMessages(sampleMessages);
        });
    }
  }, [selectedConv]);

  // Send message
  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !selectedConv) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const messageToSend = {
      conversationId: selectedConv.id,
      sender: currentUser,
      receiver: selectedConv.userId || "other",
      text: newMsg.trim(),
      time: timeStr,
      date: now,
    };

    try {
      await axios.post("http://localhost:5000/api/messages", messageToSend);

      setMessages((prev) => [...prev, { ...messageToSend, fromSelf: true }]);
    } catch (err) {
      console.error("Error sending message", err.response?.data || err.message);
    }

    setNewMsg("");
  };

  // Group messages by date
  const groupMessagesByDate = (msgs) => {
    const groups = {};
    msgs.forEach((msg) => {
      const dateKey = new Date(msg.date).toDateString();
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(msg);
    });
    return groups;
  };

  const groupedMessages = groupMessagesByDate(messages);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main Area */}
      <main className="flex-1 flex flex-col">
        {/* Top Profile Bar */}
        <header className="sticky top-0 z-20 bg-white border-b">
          <div className="h-16 px-4 md:px-6 flex items-center justify-between">
            <h1 className="text-lg md:text-xl font-semibold">Message</h1>
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <button
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Notifications"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5" />
                  <path d="M13.73 21a2 2 0 01-3.46 0" />
                </svg>
              </button>
              {/* Profile Avatar */}
              <img
                src="https://i.pravatar.cc/40?img=36"
                alt="Profile"
                className="h-9 w-9 rounded-full object-cover"
              />
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Conversation List */}
          <aside className="w-80 max-w-xs bg-white border-r hidden md:flex flex-col">
            <div className="px-6 pt-4 flex items-center">
              <input
                type="text"
                placeholder="Search Names"
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>
            <div className="overflow-y-auto flex-1 mt-1">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConv(conv)}
                  className={`flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer border-b ${
                    selectedConv?.id === conv.id ? "bg-gray-100" : ""
                  }`}
                >
                  <img
                    src={conv.avatar}
                    alt={conv.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{conv.name}</div>
                    <div className="text-xs text-gray-500 truncate w-36">
                      {conv.lastMsg}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-xs text-gray-400">{conv.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Chat Window */}
          <section className="flex-1 flex flex-col bg-gray-50">
            {selectedConv ? (
              <>
                {/* Chat Topbar */}
                <div className="border-b px-6 py-4 bg-white flex items-center gap-3">
                  <img
                    src={selectedConv.avatar}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{selectedConv.name}</div>
                    <div className="text-xs text-green-500">Online</div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                  {Object.entries(groupedMessages).map(([date, msgs], i) => (
                    <div key={i} className="flex flex-col gap-4">
                      {/* Date Separator */}
                      <div className="text-center text-xs text-gray-400">
                        {date === new Date().toDateString() ? "Today" : date}
                      </div>

                      {/* Messages under this date */}
                      {msgs.map((msg, j) => (
                        <div
                          key={j}
                          className={`flex ${
                            msg.fromSelf || msg.sender === currentUser
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`rounded-lg px-3 py-1.5 max-w-xs text-sm leading-snug ${
                              msg.fromSelf || msg.sender === currentUser
                                ? "bg-indigo-600 text-white"
                                : "bg-white border"
                            }`}
                          >
                            {msg.text}
                            <div className="text-[10px] text-gray-300 mt-0.5 text-right">
                              {msg.time}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={handleSend}
                  className="px-6 py-4 bg-white border-t flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Send your message..."
                    value={newMsg}
                    onChange={(e) => setNewMsg(e.target.value)}
                    className="flex-1 rounded-full border px-4 py-2 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-indigo-600 hover:bg-indigo-700 p-2"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.93 17.07L18 10 2.93 2.93 2 7l12 3-12 3z" />
                    </svg>
                  </button>
                </form>
              </>
            ) : (
              <div className="flex items-center justify-center flex-1 text-gray-500">
                Select a conversation to start chatting
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

