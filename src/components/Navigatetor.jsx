import { FaBarsStaggered } from "react-icons/fa6";
import { MdNotificationsActive } from "react-icons/md";
import NotificationButton from "./Notification";

export default function Navigatetor({ onToggleMenu }) {
  return (
    <>
      <div className="w-[100%] h-[70px] bg-white shadow-md flex items-center justify-between px-4 sticky top-0 left-0 z-20">
        <div className="w-full flex justify-between items-center">
          <button
            type="button"
            onClick={onToggleMenu}
            className="text-2xl font-bold text-green-500 cursor-pointer p-2 rounded hover:bg-gray-100"
          >
            <FaBarsStaggered />
          </button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
              {/*  */}

              {/* Notification */}
              <NotificationButton notificationCount={3} />

              {/* dark mode toggle */}
              <button className="p-2 rounded-full hover:bg-gray-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </button>
              <div>
                <p className="text-[17px] font-medium text-gray-700">
                  Welcome, Chan!
                </p>
                <p className="text-[12px] font-medium text-gray-700">
                  support@chanreykorn.com.kh
                </p>
              </div>

              <div className="w-[45px] h-[45px] rounded-full bg-gray-300 flex items-center justify-center">
                {/* <span className="text-sm font-bold text-gray-700">A</span> */}
                <img
                  src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Avatar"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
