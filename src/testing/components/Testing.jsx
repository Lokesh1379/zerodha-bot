import { motion } from "framer-motion";
import ExpiryDateTabs from "../../layouts/expiryDates/components/ExpiryTabs";

const Loading = () => {
  // Generate candle data
  const generateCandles = (count) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      height: 10 + Math.random() * 30,
      isUp: Math.random() > 0.5,
      delay: i * 0.2,
    }));
  };

  const candles = generateCandles(5);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      <div>
        <div className="flex justify-center items-end h-10 gap-1">
          {candles.map((candle) => (
            <motion.div
              key={candle.id}
              className={`w-2 ${candle.isUp ? "bg-green-500" : "bg-red-500"}`}
              initial={{ height: 5 }}
              animate={{
                height: [5, candle.height, 5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: candle.delay,
              }}
            />
          ))}
        </div>
        <span className="text-white animate-pulse text-xs">Loading....</span>
      </div>
      <ExpiryDateTabs />
    </div>
  );
};

export default Loading;
