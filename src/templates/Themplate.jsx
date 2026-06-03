import { useState } from "react";
import Navigatetor from "../components/Navigatetor";
import Slider from "../components/Slider";
import { Outlet } from "react-router-dom";

function Themplate() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleMenu = () => {
    if (window.innerWidth < 768) {
      setIsMobileOpen((prev) => !prev);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      <div className="w-full min-h-screen bg-gray-100">
        <div className="md:flex">
          <Slider
            collapsed={isCollapsed}
            mobileOpen={isMobileOpen}
            onCloseMobile={closeMobileMenu}
          />

          <div className="flex-1 min-h-screen">
            <Navigatetor onToggleMenu={handleToggleMenu} />
            <div className="p-4">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Themplate;
