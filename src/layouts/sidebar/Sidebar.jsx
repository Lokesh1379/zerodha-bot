import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Settings,
  BarChart3,
  Wallet,
  Bell,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: Home },
    { name: "Profile", icon: User },
    { name: "Analytics", icon: BarChart3 },
    { name: "Wallet", icon: Wallet },
    { name: "Notifications", icon: Bell },
    { name: "Settings", icon: Settings },
  ];

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const sidebarVariants = {
    open: { width: 256, transition: { duration: 0.3 } },
    collapsed: { width: 80, transition: { duration: 0.3 } },
  };

  const itemVariants = {
    open: { opacity: 1, x: 0, transition: { duration: 0.2 } },
    collapsed: { opacity: 0, x: -20, transition: { duration: 0.2 } },
  };

  const logoVariants = {
    open: { scale: 1, transition: { duration: 0.3 } },
    collapsed: { scale: 0.8, transition: { duration: 0.3 } },
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <motion.div
        className="flex items-center justify-center py-6 border-b border-gray-700"
        variants={logoVariants}
        animate={isCollapsed ? "collapsed" : "open"}
      >
        {isCollapsed ? (
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">D</span>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="text-white text-xl font-bold">Dashboard</span>
          </div>
        )}
      </motion.div>

      {/* Menu Items */}
      <nav className="mt-8 flex-1">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <button
                  onClick={() => setActiveItem(item.name)}
                  className={`w-full flex items-center py-3 px-4 rounded-full transition-all duration-200 ${
                    activeItem === item.name
                      ? "bg-gradient-to-r from-purple-500 to-blue-700 text-white"
                      : "text-gray-400 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        variants={itemVariants}
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        className="ml-4 font-medium"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Profile and Logout */}
      <div className="p-4 border-t relative bottom-0 border border-gray-700">
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">John Doe</p>
                <p className="text-gray-400 text-xs">Admin</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileSidebar}
          className="p-2 rounded-lg bg-gray-800 text-white focus:outline-none"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50"
          />
        )}
      </AnimatePresence>

      {/* Sidebar for desktop */}
      <motion.div
        variants={sidebarVariants}
        animate={isCollapsed ? "collapsed" : "open"}
        initial="open"
        className="hidden lg:flex fixed left-0 top-0 h-full bg-gray-800 border-r border-gray-700 flex-col z-40"
      >
        <SidebarContent />

        {/* Collapse button */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 outline-none top-1/2 bg-gray-800 hover:bg-gray-700 text-white p-1 rounded-full border border-gray-700"
        >
          <ChevronLeft
            size={16}
            className={`transition-transform duration-300 ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </motion.div>

      {/* Sidebar for mobile */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25 }}
            className="lg:hidden fixed left-0 top-0 h-full w-64 bg-gray-800 border-r border-gray-700 flex-col z-40"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
