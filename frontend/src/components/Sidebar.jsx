import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  CheckSquare,
  Users,
  MessageCircle,
  Settings,
  HelpCircle,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-60 bg-white h-screen border-r flex flex-col justify-between">
      {/* Logo Section */}
      <div>
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="w-10 h-10 rounded-md bg-indigo-600 flex items-center justify-center">
            <LayoutGrid className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-semibold text-gray-800">DNX</h1>
        </div>

        {/* Navigation */}
        <nav className="mt-4 space-y-1 px-3">
          <NavLink
            to="/overview"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-gray-100 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <LayoutGrid className="w-5 h-5" />
            Overview
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-gray-100 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <CheckSquare className="w-5 h-5" />
            Task
          </NavLink>

          <NavLink
            to="/mentors"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-gray-100 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <Users className="w-5 h-5" />
            Mentors
          </NavLink>

          <NavLink
            to="/messages"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-gray-100 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <MessageCircle className="w-5 h-5" />
            Message
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-gray-100 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <Settings className="w-5 h-5" />
            Settings
          </NavLink>
        </nav>
      </div>

      {/* Help Center */}
      <div className="m-4 p-4 rounded-xl bg-gray-900 text-white flex flex-col items-center text-center shadow-md">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3">
          <HelpCircle className="w-6 h-6 text-gray-900" />
        </div>
        <h3 className="font-medium">Help Center</h3>
        <p className="text-xs text-gray-300 mt-1">
          Having Trouble in Learning? Please contact us for more questions.
        </p>
        <button className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm">
          Go To Help Center
        </button>
      </div>
    </aside>
  );
}
