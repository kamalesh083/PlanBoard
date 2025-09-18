import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200">
      {/* Glowing background circle */}
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-gradient-to-tr from-orange-400/30 via-pink-400/20 to-purple-400/30 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 0.9, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated Calendar Icon with subtle shadow */}
      <motion.div
        className="relative w-24 h-24 rounded-2xl shadow-2xl flex items-center justify-center bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 text-white text-4xl"
        animate={{ scale: [1, 1.15, 1], rotate: [0, 12, -12, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        🗓️
      </motion.div>

      {/* Progress dots with gradient pulse */}
      <div className="flex space-x-3 mt-6">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400"
            animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Typing-like shimmer text */}
      <motion.p
        className="mt-6 text-lg font-semibold text-gray-100 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Preparing your planner...
      </motion.p>
    </div>
  );
};

export default Loading;
