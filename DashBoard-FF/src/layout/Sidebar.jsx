import React, { useState, useMemo, useEffect } from "react";
import {
  FiHome,
  FiShoppingCart,
  FiUsers,
  FiMenu,
  FiBox,
  FiCreditCard,
  FiUserCheck,
  FiAward,
  FiSettings,
  FiShield,
  FiCloud,
  FiBriefcase,
  FiFolder,
  FiPackage,
  FiGrid,
} from "react-icons/fi";

export default function Sidebar({ open, activeKey, onSelect }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const menuItems = [
    { key: "home", icon: <FiHome />, label: "خانه" },
    { key: "cashier", icon: <FiCreditCard />, label: "مدیریت صندوق" },
    { key: "menu", icon: <FiMenu />, label: "منو" },
    { key: "orders", icon: <FiShoppingCart />, label: "سفارشات" },
    { key: "inventory", icon: <FiBox />, label: "انبار" },
    { key: "club", icon: <FiUsers />, label: "باشگاه مشتریان" },
    { key: "hr", icon: <FiUserCheck />, label: "منابع انسانی" },
  ];

  const [internalActiveKey, setInternalActiveKey] = useState(
    activeKey ?? menuItems[0].key
  );

  useEffect(() => {
    if (activeKey) setInternalActiveKey(activeKey);
  }, [activeKey]);

  const containerClasses = useMemo(
    () =>
      `bg-white transition-all duration-300 ${
        open ? "w-64" : "w-16"
      } h-screen shadow-md border-e border-gray-100/80`,
    [open]
  );

  return (
    <nav
      className={containerClasses}
      aria-label="نوار کناری"
      role="navigation"
      data-state={open ? "expanded" : "collapsed"}
    >
      <div className="p-4 border-b border-gray-200/70 flex items-center min-h-[56px]">
        {open ? (
          <h1 className="text-lg font-extrabold tracking-tight text-gray-900">
            FoodFlow
          </h1>
        ) : (
          <div
            aria-hidden
            className="mx-auto h-9 w-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white grid place-items-center shadow-sm"
          >
            D
          </div>
        )}
      </div>
      <ul className="mt-3 px-2" role="menu">
        {menuItems.map((item) => {
          const isActive = (activeKey ?? internalActiveKey) === item.key;
          return (
            <li key={item.key} role="none" className="mb-1 last:mb-0">
              <button
                type="button"
                role="menuitem"
                aria-current={isActive ? "page" : undefined}
                title={!open ? item.label : undefined}
                onClick={() => {
                  setInternalActiveKey(item.key);
                  onSelect?.(item.key);
                }}
                className={`group w-full flex items-center gap-3 rounded-lg px-3 py-2.5 outline-none transition
                  text-gray-700
                  hover:bg-gray-100
                  focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white
                  ${isActive ? "bg-indigo-50 text-indigo-700" : ""}`}
              >
                <span
                  className={`text-xl shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? "text-indigo-600" : ""
                  }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`${
                    open ? "block" : "hidden"
                  } font-medium truncate grow text-start`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className={`mt-3 mx-2 ${open ? "block" : "hidden"}`}>
        <div className="rounded-xl p-3 bg-gradient-to-br from-yellow-400 via-amber-400 to-amber-600 text-amber-950 shadow-md ring-1 ring-amber-300/60">
          <div className="flex items-center gap-3">
            <span className="text-2xl">
              <FiAward />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold">اشتراک شما</p>
              <p className="text-xs font-medium truncate">
                60 روز مانده ارتقا به سطح الماس
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={`mt-3 mx-2 ${open ? "hidden" : "block"}`}>
        <div className="rounded-lg p-2 bg-gradient-to-br from-yellow-400 to-amber-600 text-amber-950 shadow-md ring-1 ring-amber-300/60 grid place-items-center">
          <FiAward className="text-xl" />
        </div>
      </div>
      <div className="mt-auto" />

      {/* Settings expandable at bottom */}
      <div
        className="px-2 py-2 border-t border-gray-200/70"
        onMouseEnter={() => setSettingsOpen(true)}
        onMouseLeave={() => setSettingsOpen(false)}
      >
        <button
          type="button"
          className={`group w-full flex items-center gap-3 rounded-lg px-3 py-2.5 outline-none transition text-gray-700 hover:bg-gray-100 ${
            open ? "justify-start" : "justify-center"
          }`}
          aria-expanded={open ? settingsOpen : undefined}
          onClick={() => setSettingsOpen((v) => !v)}
          title={!open ? "تنظیمات" : undefined}
        >
          <span className="text-xl shrink-0 group-hover:scale-110 transition-transform duration-200">
            <FiSettings />
          </span>
          <span
            className={`${
              open ? "block" : "hidden"
            } font-medium truncate grow text-start`}
          >
            تنظیمات
          </span>
          <span
            className={`${open ? "block" : "hidden"} text-xs text-gray-500`}
          >
            {settingsOpen ? "—" : "+"}
          </span>
        </button>

        {/* Submenu */}
        <div
          className={`${
            open && settingsOpen ? "block" : "hidden"
          } mt-2 ms-4 border-s border-gray-200/70 ps-2 space-y-1`}
        >
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiShield className="text-base" />
            <span className="truncate">نقش ها و دسترسی ها</span>
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiCloud className="text-base" />
            <span className="truncate">بکاپ گیری خودکار</span>
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiBriefcase className="text-base" />
            <span className="truncate">مدیریت دپارتمان ها</span>
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiFolder className="text-base" />
            <span className="truncate">مدیریت دسته بندی ها</span>
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiPackage className="text-base" />
            <span className="truncate">مدیریت آیتم ها</span>
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-gray-100 text-gray-700"
          >
            <FiGrid className="text-base" />
            <span className="truncate">مدیریت سالن ها و میزها</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
