"use client";

import { motion } from "framer-motion";

export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-100">
            {/* Top-right purple blob */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ duration: 2 }}
                className="absolute -top-20 -right-20 w-[30rem] h-[30rem] bg-purple-300 rounded-full blur-3xl"
            />

            {/* Bottom-left indigo blob */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ duration: 2, delay: 0.5 }}
                className="absolute -bottom-20 -left-20 w-[30rem] h-[30rem] bg-indigo-300 rounded-full blur-3xl"
            />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-grid-slate-100/[0.03] bg-[bottom_1px_center] mask-image:linear-gradient(transparent,black)"></div>
        </div>
    );
}
