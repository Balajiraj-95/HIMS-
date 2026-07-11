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
  const location = useLocation();
  const navigate = useNavigate();

  // Multiple submenu support
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isMenuItemActive = (path) => {
    return location.pathname === path;
  };

  const handleClick = (path) => {
    navigate(path);
  };

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard-new",
      icon: FiHome,
    },

    {
      title: "Patients",
      path: "/patient-management",
      icon: FiUsers,
    },

    {
      title: "OPD",
      path: "/out-patients",
      icon: FiUserPlus,
    },

    {
      title: "IPD",
      path: "/in-patients",
      icon: FiHeart,
    },

    {
      title: "Emergency",
      path: "/emergency",
      icon: FiAlertTriangle,
    },

    {
      title: "Bed & Wards",
      path: "/bet-management",
      icon: FiGrid,
    },

    {
      title: "OT Management",
      path: "/ot-management",
      icon: FaBed,
    },

    {
      title: "Nursing",
      path: "/nurseprofile",
      icon: FiClipboard,
    },

    {
      title: "Users",
      path: "/users",
      icon: FiUsers,
    },

    {
      title: "EMR",
      path: "/emr-patients",
      icon: FiFileText,
    },

    {
      title: "Lab",
      path: "/diagnosticorders",
      icon: FiActivity,
    },

    {
      title: "Radiology",
      path: "/radiology",
      icon: FiCamera,
    },

    {
      title: "Pharmacy",
      path: "/pharmacyorders",
      icon: FiShoppingBag,
    },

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
      ],
    },

    {
      title: "Billing & Payments",
      path: "/payments",
      icon: FiCreditCard,
    },

    {
      title: "Inventory",
      path: "/inventory",
      icon: FiPackage,

      submenu: [
        {
          title: "Item Management",
          // path: "/inventory/item-management",

          submenu: [
            {
              title: "Item Master",
              path: "/item-master",
            },
            {
              title: "Item Category",
              path: "/inventory/item-category",
            },
            {
              title: "Formulary",
              path: "/inventory/formulary",
            },
          ],
        },

        {
          title: "Store Management",
          // path: "/inventory/store-management",

          submenu: [
            {
              title: "Store List",
              path: "/inventory/store-list",
            },
            {
              title: "Location Hierarchy",
              path: "/inventory/location-hierarchy",
            },
            {
              title: "Storage Bin",
              path: "/inventory/storage-bin",
            },
          ],
        },

        {
          title: "Procurement",
          // path: "/inventory/procurement",

          submenu: [
            {
              title: "Purchase Requisition",
              path: "/inventory/purchase-requisition",
            },
            {
              title: "Purchase Orders",
              path: "/inventory/purchase-orders",
            },
            {
              title: "Goods Receive Note (GRN)",
              path: "/inventory/grn",
            },
            {
              title: "Purchase Invoice",
              path: "/inventory/purchase-invoice",
            },
          ],
        },

        {
          title: "Supplier Management",
          // path: "/inventory/supplier-management",

          submenu: [
            {
              title: "Supplier Master",
              path: "/inventory/supplier-master",
            },
            {
              title: "Supplier Performance",
              path: "/inventory/supplier-performance",
            },
          ],
        },

        {
          title: "Stock Management",
          // path: "/inventory/stock-management",

          submenu: [
            {
              title: "Current Stock",
              path: "/inventory/current-stock",
            },
            {
              title: "Batch Management",
              path: "/inventory/batch-management",
            },
            {
              title: "Expiry Tracking",
              path: "/inventory/expiry-tracking",
            },
            {
              title: "Stock Ledger",
              path: "/inventory/stock-ledger",
            },
          ],
        },

        {
          title: "Stock Adjustment",
          // path: "/inventory/stock-adjustment",

          submenu: [
            {
              title: "Physical Stock Count",
              path: "/inventory/physical-stock-count",
            },
            {
              title: "Stock Movement",
              path: "/inventory/stock-movement",
            },
          ],
        },

        {
          title: "Transfers",
          // path: "/inventory/transfers",

          submenu: [
            {
              title: "Return From Patient",
              path: "/inventory/return-from-patient",
            },
            {
              title: "Return To Supplier",
              path: "/inventory/return-to-supplier",
            },
            {
              title: "Quarantine",
              path: "/inventory/quarantine",
            },
          ],
        },

        {
          title: "Pharmacy Integration",
          // path: "/inventory/pharmacy-integration",

          submenu: [
            {
              title: "Dispensing",
              path: "/inventory/dispensing",
            },
            {
              title: "Prescription Fulfillment",
              path: "/inventory/prescription-fulfillment",
            },
            {
              title: "Reorder Management",
              path: "/inventory/reorder-management",
            },
          ],
        },

        {
          title: "Reports",
          path: "/inventory/reports",
        },
      ],
    },

    {
      title: "Appointments",
      path: "/appointments",
      icon: FiCalendar,
    },

    {
      title: "Service Master",
      path: "/service-master",
      icon: FiLayers,
    },

    {
      title: "Reports & Analytics",
      path: "/analytics",
      icon: FiBarChart2,
    },

    {
      title: "Settings",
      path: "/change-password",
      icon: FiSettings,
    },
  ];

  const isActiveMenu = (item) => {
  if (item.path && location.pathname === item.path) {
    return true;
  }

  if (item.submenu) {
    return item.submenu.some((sub) => isActiveMenu(sub));
  }

  return false;
};


  const renderMenu = (items, level = 0) => {
  return items.map((item) => {
    const Icon = item.icon;
    const hasChildren = item.submenu && item.submenu.length > 0;
const menuKey = item.path || item.title;
   const active = isActiveMenu(item);
   const isOpen = openMenus[menuKey] || active;

    return (
      <div key={item.path}>
        <div
    onClick={() => {
  handleClick(item.path);

  if (item.submenu) {
toggleMenu(menuKey);  }
}}
          className={`flex items-center justify-between rounded-lg cursor-pointer text-sm transition-all duration-200
            ${
              active
                ? "bg-gradient-to-r from-[#10d4c2] to-[#16b8a8] text-white shadow-lg shadow-cyan-500/20"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            }`}
          style={{
            padding: "10px 12px",
            marginLeft: level * 16,
            marginTop: 4,
          }}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-5 h-5 shrink-0" />}
            {!collapsed && <span>{item.title}</span>}
          </div>

          {hasChildren && !collapsed && (
            <FiChevronDown
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          )}
        </div>

        {hasChildren && isOpen && !collapsed && (
          <div>{renderMenu(item.submenu, level + 1)}</div>
        )}
      </div>
    );
  });
};
return (
  <div className="h-screen px-3 py-5 font-medium text-white rounded-md bg-gradient-to-b from-[#24184f] via-[#2b215f] to-[#211749] flex flex-col">
    {/* Scrollable Menu */}
    <div className="flex-1 overflow-y-auto scrollHide pr-1">
      <div className="flex flex-col gap-2">
        {renderMenu(menuItems)}
      </div>
    </div>

    {/* Logout */}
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