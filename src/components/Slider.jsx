import { NavLink } from "react-router-dom";
import { BiHomeAlt2 } from "react-icons/bi";
import { BiTrip } from "react-icons/bi";
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import { MdOutlineSpeed } from "react-icons/md";
import { IoAnalytics } from "react-icons/io5";
import { GrConnectivity } from "react-icons/gr";
import { LiaMotorcycleSolid } from "react-icons/lia";
import { GrInstall } from "react-icons/gr";
import { TbReportSearch } from "react-icons/tb";
import { GrCompliance } from "react-icons/gr";
import { MdOutlineManageHistory } from "react-icons/md";
import { TbApi } from "react-icons/tb";
import { IoIosSettings } from "react-icons/io";
import { FaUserCog } from "react-icons/fa";

export default function Slider({ collapsed }) {
  const menuItems = [
    { icon: BiHomeAlt2, path: "/", label: "Dashboard" },
    { icon: BiTrip, path: "/trip", label: "Trip & Driving Analysis" },
    {
      icon: HiOutlineWrenchScrewdriver,
      path: "/driver-performance",
      label: "Driver Performance",
    },
    {
      icon: MdOutlineSpeed,
      path: "/speed-violation",
      label: "Speed & Violation Control",
    },
    { icon: IoAnalytics, path: "/idle-analysis", label: "Idle Time Analysis" },
    {
      icon: GrConnectivity,
      path: "/connectivity",
      label: "Signal & Connectivity",
    },
    {
      icon: LiaMotorcycleSolid,
      path: "/inspection",
      label: "Vehicle Inspection",
    },
    {
      icon: GrInstall,
      path: "/maintenance",
      label: "Maintenance & Installation",
    },
    { icon: TbReportSearch, path: "/reports", label: "Reports Center" },
    { icon: GrCompliance, path: "/compliance", label: "Safety & Compliance" },
    {
      icon: MdOutlineManageHistory,
      path: "/geofence",
      label: "Geofence Management",
    },
    { icon: TbApi, path: "/integration", label: "Integration & API" },
    { icon: IoIosSettings, path: "/settings", label: "System Settings" },
    { icon: FaUserCog, path: "/users", label: "User Management" },
  ];

  return (
    <>
      <div
        className={` ${collapsed ? "w-[90px]" : "w-[300px]"} h-screen bg-[#040829] duration-300 ease-in-out overflow-visible sticky top-0 left-0 z-20`}
      >
        {/* Logo */}
        <div
          className={`flex items-center justify-center pt-5 pb-5 ${collapsed ? "px-2" : "px-0"}`}
        >
          <img
            className={`${collapsed ? "w-[48px]" : "w-[130px]"} h-auto object-contain duration-300 ease-in-out`}
            src="https://saisonsholding.com/api/uploads/1753419431155-Artboard23copy.png"
            alt=""
          />
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group relative flex items-center ${collapsed ? "justify-center" : "justify-start"} gap-3 p-3 transition-colors duration-300 ${isActive ? "bg-blue-600 text-white" : "text-white hover:bg-[#2b2d4a]/[.5]"}`
              }
            >
              <Icon className="text-white text-xl" />
              <span
                className={`text-white transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${collapsed ? "max-w-0 opacity-0" : "max-w-[220px] opacity-100"}`}
              >
                {item.label}
              </span>
              {collapsed && (
                <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 -translate-x-2 ml-3 whitespace-nowrap rounded-md border border-white/10 bg-[#040829] px-3 py-1 text-sm text-white opacity-0 shadow-lg shadow-black/20 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-x-0">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>
    </>
  );
}
