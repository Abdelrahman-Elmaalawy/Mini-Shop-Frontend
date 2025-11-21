import { motion } from "framer-motion";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-transparent">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-14 h-14 border-4 border-gray-300 border-t-black rounded-full shadow-md"
      />
      <p className="mt-4 text-gray-700 font-semibold tracking-wide text-sm">
        Loading, please wait...
      </p>
    </div>
  );
}
