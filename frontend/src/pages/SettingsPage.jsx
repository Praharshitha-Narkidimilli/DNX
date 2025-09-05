import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar.jsx";

export default function SettingsPage() {
  // general
  const [activeTab, setActiveTab] = useState("general");
  const [language, setLanguage] = useState("English (Default)");
  const [timezone, setTimezone] = useState("IST");
  const [timeFormat, setTimeFormat] = useState("24");

  // notifications
  const [msg, setMsg] = useState(true);
  const [taskUpdate, setTaskUpdate] = useState(false);
  const [taskDeadline, setTaskDeadline] = useState(true);
  const [mentorHelp, setMentorHelp] = useState(false);

  // optional: show save feedback
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // load settings from backend
    axios
      .get("http://localhost:5000/api/settings")
      .then((res) => {
        const s = res.data;
        if (!s) return;
        setLanguage(s.language ?? "English (Default)");
        setTimezone(s.timezone ?? "IST");
        setTimeFormat(s.timeFormat ?? "24");

        // support both nested notifications object and flat fields
        if (s.notifications) {
          setMsg(Boolean(s.notifications.msg));
          setTaskUpdate(Boolean(s.notifications.taskUpdate));
          setTaskDeadline(Boolean(s.notifications.taskDeadline));
          setMentorHelp(Boolean(s.notifications.mentorHelp));
        } else {
          setMsg(Boolean(s.msg ?? true));
          setTaskUpdate(Boolean(s.taskUpdate ?? false));
          setTaskDeadline(Boolean(s.taskDeadline ?? true));
          setMentorHelp(Boolean(s.mentorHelp ?? false));
        }
      })
      .catch((err) => {
        // silently ignore — default values will be used
        console.error("Error fetching settings", err);
      });
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    try {
      const payload = {
        language,
        timezone,
        timeFormat,
        notifications: {
          msg,
          taskUpdate,
          taskDeadline,
          mentorHelp,
        },
      };

      await axios.post("http://localhost:5000/api/settings", payload);
      // quick feedback
      alert("Settings saved successfully!");
    } catch (err) {
      console.error("Error saving settings", err);
      alert("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Top Nav (same as MessagePage) */}
        <header className="sticky top-0 z-20 bg-white border-b">
          <div className="h-16 px-4 md:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-lg md:text-xl font-semibold">Settings</h1>
            </div>

            <div className="flex items-center gap-3">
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
                {/* small dot can be added here if needed */}
              </button>

              <img
                src="https://i.pravatar.cc/40?img=36"
                alt="Profile"
                className="h-9 w-9 rounded-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-6">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-6">
            {/* Tabs */}
            <div className="border-b mb-6 flex gap-6">
              <Tab
                label="General"
                active={activeTab === "general"}
                onClick={() => setActiveTab("general")}
              />
              <Tab
                label="Notification"
                active={activeTab === "notification"}
                onClick={() => setActiveTab("notification")}
              />
            </div>

            {/* General Tab */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Language
                  </label>
                  <div className="relative">
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full border rounded-lg p-2 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                      <option>English (Default)</option>
                      <option>Spanish</option>
                      <option>Hindi</option>
                    </select>
                    <Chevron />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Timezone
                  </label>
                  <div className="relative">
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full border rounded-lg p-2 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                      <option>English (Default)</option>
                      <option>GMT</option>
                      <option>IST</option>
                    </select>
                    <Chevron />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Time Format
                  </label>
                  <div className="flex items-center gap-4">
                    <RadioPill
                      checked={timeFormat === "24"}
                      onChange={() => setTimeFormat("24")}
                      label="24 Hours"
                    />
                    <RadioPill
                      checked={timeFormat === "12"}
                      onChange={() => setTimeFormat("12")}
                      label="12 Hours"
                    />
                  </div>
                </div>

                <PrimaryButton onClick={saveSettings} disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </PrimaryButton>
              </div>
            )}

            {/* Notification Tab */}
            {activeTab === "notification" && (
              <div className="space-y-4">
                <Row label="Message">
                  <Switch checked={msg} onChange={setMsg} />
                </Row>
                <Row label="Task Update">
                  <Switch checked={taskUpdate} onChange={setTaskUpdate} />
                </Row>
                <Row label="Task Deadline">
                  <Switch checked={taskDeadline} onChange={setTaskDeadline} />
                </Row>
                <Row label="Mentor Help">
                  <Switch checked={mentorHelp} onChange={setMentorHelp} />
                </Row>

                <PrimaryButton onClick={saveSettings} className="mt-4" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </PrimaryButton>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------- tiny UI helpers ---------- */

function Tab({ label, active, onClick }) {
  return (
    <button
      className={`relative px-3 pb-3 -mb-px text-sm font-medium transition-colors ${
        active ? "text-indigo-600" : "text-gray-500 hover:text-gray-700"
      }`}
      onClick={onClick}
    >
      {label}
      <span
        className={`absolute left-0 right-0 -bottom-[1px] h-0.5 rounded-full transition-all ${
          active ? "bg-indigo-600" : "bg-transparent"
        }`}
      />
    </button>
  );
}

function Chevron() {
  return (
    <svg
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function RadioPill({ checked, onChange, label }) {
  return (
    <label className="inline-block">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <div
        className={`flex items-center gap-2 px-4 h-9 rounded-md border transition-all
        peer-checked:border-indigo-600 peer-checked:ring-4 ring-indigo-100`}
      >
        <span
          className={`h-3 w-3 rounded-full border ${
            checked ? "border-indigo-600 ring-2 ring-indigo-600" : "border-gray-300"
          }`}
        />
        <span className="text-sm">{label}</span>
      </div>
    </label>
  );
}

function Switch({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors 
        ${checked ? "bg-indigo-600" : "bg-gray-300"}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
          ${checked ? "translate-x-4" : "translate-x-1"}`}
      />
    </button>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm">{label}</span>
      {children}
    </div>
  );
}

function PrimaryButton({ children, className = "", disabled, ...props }) {
  return (
    <button
      className={`bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg ${className} ${disabled ? "opacity-70 cursor-not-allowed" : ""
        }`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
