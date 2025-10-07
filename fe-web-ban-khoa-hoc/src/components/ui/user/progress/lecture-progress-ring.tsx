import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

export const LectureProgressRing = ({ progress }: { progress: number }) => {
  const percent = useMotionValue(0);
  const background = useTransform(
    percent,
    (latest) => `conic-gradient(#07bd07 ${latest}%, #d1d5db ${latest}% 100%)`
  );

  useEffect(() => {
    const controls = animate(percent, progress, {
      duration: 1.2,
      ease: "easeInOut",
    });
    return controls.stop;
  }, [progress]);

  return (
    <motion.div
      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium text-gray-700"
      style={{ background }}
    >
      <div className="w-5 h-5 text-green-600 bg-white rounded-full flex items-center justify-center border border-gray-300">
        {Math.floor(progress)}
      </div>
    </motion.div>
  );
};
