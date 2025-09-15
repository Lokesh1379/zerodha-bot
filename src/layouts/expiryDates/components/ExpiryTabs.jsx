import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ExpiryDateTabs = () => {
  const [selectedExpiry, setSelectedExpiry] = useState("");
  const [activeTab, setActiveTab] = useState(0);

  // Sample expiry dates
  const expiries = [
    "2023-10-20",
    "2023-11-17",
    "2023-12-15",
    "2024-01-19",
    "2024-02-16",
  ];

  const handleTabClick = (index, date) => {
    setActiveTab(index);
    setSelectedExpiry(date);
    // You would call fetchOptions(date) here in a real implementation
  };

  return (
    <div className=" bg-gray-900 h-full w-full flex items-center justify-center">
      <div className="w-full">
        <div className="mb-8 bg-gray-800 p-6 rounded-xl shadow-2xl">
          <label className="block text-sm font-medium mb-4 text-gray-300">
            Select Expiry Date
          </label>

          {/* Tabs Container */}
          <div className="flex flex-wrap gap-2 mb-4">
            {expiries.map((date, index) => (
              <motion.button
                key={date}
                onClick={() => handleTabClick(index, date)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === index
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-300"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeTab === index && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-600 rounded-lg"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 35,
                    }}
                  />
                )}
                <span className="relative z-10">
                  {new Date(date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Selected Date Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedExpiry}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-4 p-4 bg-gray-700 rounded-lg"
            >
              {selectedExpiry ? (
                <div className="text-center">
                  <p className="text-gray-300">Selected Expiry:</p>
                  <p className="text-xl font-semibold text-white">
                    {new Date(selectedExpiry).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              ) : (
                <p className="text-center text-gray-400">
                  Please select an expiry date
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Additional content to demonstrate the dark theme */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-2xl">
          <h3 className="text-lg font-semibold text-white mb-4">How to use</h3>
          <p className="text-gray-300">
            Click on any of the dates above to select it as the expiry date. The
            selected date will be displayed with a smooth animation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExpiryDateTabs;
