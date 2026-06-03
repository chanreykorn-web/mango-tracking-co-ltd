import React, { useState, useRef, useEffect } from "react";
import { MdNotificationsActive } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

export default function NotificationButton({ notificationCount = 0 }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    {
      id: 1,
      icon: <FaUserCircle className="w-10 h-10 text-blue-500" />,
      title: "New User",
      description: "John Doe has registered an account.",
      date: "2 min ago",
    },
    {
      id: 2,
      icon: <FaUserCircle className="w-10 h-10 text-green-500" />,
      title: "Order Completed",
      description: "Order #1234 has been completed.",
      date: "1 hour ago",
    },
    {
      id: 3,
      icon: <FaUserCircle className="w-10 h-10 text-orange-500" />,
      title: "System Update",
      description: "System updated successfully.",
      date: "30/30/2024",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative inline-block">
      {/* Notification Button */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full bg-[#f0af0c] hover:bg-[#f0af0c]/80 transition-all duration-300"
      >
        <MdNotificationsActive className="h-6 w-6 text-black" />

        {notificationCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1 text-xs text-white bg-red-500 rounded-full">
            {notificationCount > 99 ? "99+" : notificationCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-full mt-5 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
          <div className="px-4 py-3 border-b">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-4 hover:bg-gray-50 border-b cursor-pointer"
              >
                {item.icon}

                <div className="flex-1">
                  <h4 className="font-medium text-sm text-gray-800">
                    {item.title}
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.description}
                  </p>

                  <span className="text-xs text-gray-400 mt-2 block">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-3 text-sm font-medium text-blue-600 hover:bg-gray-50">
            View All Notifications
          </button>
        </div>
      )}
    </div>
  );
}
