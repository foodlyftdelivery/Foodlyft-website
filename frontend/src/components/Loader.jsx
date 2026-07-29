import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";

export const Loader = ({ done }) => {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          data-testid="loading-screen"
        >
          {/* animated logo reveal */}
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Logo size={56} />
            </motion.div>
            {/* Progress bar */}
            <div className="relative w-56 h-[3px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xs uppercase tracking-[0.3em] text-[#6B7280]"
            >
              Serving your cravings
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
