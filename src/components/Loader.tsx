"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Loader() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-32 space-y-10"
        >
            <div className="relative">
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        rotate: [0, 90, 180, 270, 360],
                        borderRadius: ["30%", "50%", "30%"]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 4,
                        ease: "easeInOut"
                    }}
                    className="w-32 h-32 bg-purple-100 clay-card shadow-purple-500/20"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                        <Sparkles className="text-purple-600" size={48} />
                    </motion.div>
                </div>
            </div>
            <div className="text-center space-y-3">
                <h3 className="text-3xl font-black text-slate-800 tracking-tighter italic">Sculpting your story...</h3>
                <p className="text-slate-500 font-bold text-lg">EduStory is weaving a unique narrative for you.</p>
            </div>
        </motion.div>
    );
}