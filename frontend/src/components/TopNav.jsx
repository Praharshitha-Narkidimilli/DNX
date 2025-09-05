import React from "react";

export default function TopNav({
  title = "Message",
  avatarSrc = "https://i.pravatar.cc/40?img=36",
  onMenuClick = () => {},
  showNotification = true,
}) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b">
      <div className="h-16 max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Left side: hamburger (mobile) + optional logo + title */}
        <div className="flex items-center gap-4">
          {/* Hamburger - visible on small screens */}
          <button
            onClick={onMenuClick}
            aria-label="Open menu"
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo (hidden on very small screens if you prefer) */}
          <div className="hidden md:flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
              DNX
            </div>
          </div>

          {/* Page title */}
          <h1 className="text-lg md:text-xl font-semibold">{title}</h1>
        </div>

        {/* Right side: notifications + avatar */}
        <div className="flex items-center gap-4">
          {/* Notification bell */}
          <button
            aria-label="Notifications"
            className="relative p-2 rounded-full hover:bg-gray-100"
            title="Notifications"
          >
            <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>

            {/* red badge */}
            {showNotification && (
              <span className="absolute -top-0.5 -right-0.5 inline-flex h-2 w-2 rounded-full bg-red-500 border-2 border-white" />
            )}
          </button>

          {/* Avatar (clickable) */}
          <div className="relative">
            <img
              src={avatarSrc}
              alt="Profile"
              className="h-9 w-9 rounded-full object-cover border"
            />
            {/* small status ring or indicator if desired (example: small dot) */}
            {/* <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-2 w-2 rounded-full bg-green-400 ring-2 ring-white" /> */}
          </div>
        </div>
      </div>
    </header>
  );
}
