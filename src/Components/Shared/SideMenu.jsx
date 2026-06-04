import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiSettings,
  FiLogOut,
  FiCalendar,
  FiUsers,
  FiGrid,
  FiCreditCard,
  FiPackage,
  FiActivity,
  FiBarChart2,
  FiUserCheck,
  FiHelpCircle,
  FiUserPlus,
  FiHeart,
  FiAlertTriangle,
  FiClipboard,
  FiFileText,
  FiCamera,
  FiShoppingBag,
  FiLayers,
  FiShield,
  FiChevronDown,
} from "react-icons/fi";
import { FaBed } from "react-icons/fa";

function SideMenu({ collapsed }) {
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isMenuItemActive = (path) => {
    return location.pathname === path;
  };

  const handleClick = (path) => {
    console.log("path", path);
    navigate(path);
  };

  const menuItems = [
    { title: "Dashboard", path: "/dashboard-new", icon: FiHome },

    { title: "Patients", path: "/patient-management", icon: FiUsers },

    { title: "OPD", path: "/out-patients", icon: FiUserPlus },

    { title: "IPD", path: "/in-patients", icon: FiHeart },

    { title: "Emergency", path: "/emergency", icon: FiAlertTriangle },

    { title: "Bed & Wards", path: "/bet-management", icon: FiGrid },
    { title: "OT Management", path: "/ot-management", icon: FaBed },

    { title: "Nursing", path: "/nurseprofile", icon: FiClipboard },

    { title: "Users", path: "/users", icon: FiUsers },

    { title: "EMR", path: "/emr-patients", icon: FiFileText },

    { title: "Lab", path: "/diagnosticorders", icon: FiActivity },

    { title: "Radiology", path: "/radiology", icon: FiCamera },

    { title: "Pharmacy", path: "/pharmacyorders", icon: FiShoppingBag },
    {
      title: "Insurance",
      path: "/insurance",
      icon: FiShield,
      submenu: [
        {
          title: "Dashboard",
          path: "/insurance",
        },
        {
          title: "Insurance Company Master",
          path: "/ic-master",
        },
        {
          title: "TPA Master",
          path: "/tpa-master",
        },
        {
          title: "Insurance Plan Master",
          path: "/ip-master",
        },
        // {
        //   title: "Claim Type Master",
        //   path: "/claim-type-master",
        // },
        // {
        //   title: "Insurance Status Master",
        //   path: "/insurance-status-master",
        // },
      ],
    },
    {
      title: "Billing & Payments",
      path: "/payments",
      icon: FiCreditCard,
    },

    { title: "Inventory", path: "/inventory", icon: FiPackage },

    { title: "Appointments", path: "/appointments", icon: FiCalendar },

    { title: "Service Master", path: "/service-master", icon: FiLayers },

    { title: "Reports & Analytics", path: "/analytics", icon: FiBarChart2 },

    // { title: "Admin", path: "/admin", icon: FiShield },

    { title: "Settings", path: "/change-password", icon: FiSettings },
  ];

  return (
    <div className="h-screen px-3 py-5 font-medium text-white rounded-md bg-gradient-to-b from-[#24184f] via-[#2b215f] to-[#211749] flex flex-col">
      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto scrollHide pr-1">
        <div className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isMenuItemActive(item.path);

            return (
              <div key={item.path}>
                <div
                  title={item.title}
                  onClick={() => {
                    if (item.submenu) {
                      setOpenMenu(openMenu === item.title ? null : item.title);
                    } else {
                      handleClick(item.path);
                    }
                  }}
                  className={`flex items-center justify-between px-2 py-3 rounded-lg cursor-pointer text-sm transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-[#10d4c2] to-[#16b8a8] text-white shadow-lg shadow-cyan-500/20"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 shrink-0" />

                    {!collapsed && (
                      <span className="whitespace-nowrap">{item.title}</span>
                    )}
                  </div>

                  {item.submenu && !collapsed && (
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openMenu === item.title ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>

                {item.submenu && openMenu === item.title && !collapsed && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.submenu.map((sub) => (
                      <div
                        key={sub.path}
                        onClick={() => handleClick(sub.path)}
                        className={`px-3 py-2 rounded-md text-sm cursor-pointer ${
                          isMenuItemActive(sub.path)
                            ? "bg-cyan-500 text-white"
                            : "text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {sub.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Logout */}
      <div className="pt-3 border-t border-white/10 mt-3">
        <div
          title="Logout"
          onClick={() => handleClick("/")}
          className={`flex items-center gap-3 px-2 py-3 rounded-lg cursor-pointer text-sm transition-all duration-200 ${
            isMenuItemActive("/")
              ? "bg-gradient-to-r from-[#10d4c2] to-[#16b8a8] text-white shadow-lg shadow-cyan-500/20"
              : "text-slate-200 hover:bg-white/10 hover:text-white"
          }`}
        >
          <FiLogOut className="w-5 h-5 shrink-0" />

          {!collapsed && <span>Logout</span>}
        </div>
      </div>
    </div>
  );
}

export default SideMenu;
