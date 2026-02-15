"use client";

import { motion, HTMLMotionProps, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    className?: string;
    isLoading?: boolean;
    variant?: "primary" | "secondary";
}

export default function GradientButton({
    children,
    className,
    isLoading,
    variant = "primary",
    ...props
}: GradientButtonProps) {
    const isPrimary = variant === "primary";

    return (
        <motion.button
            whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: isPrimary
                    ? "15px 15px 35px rgba(124, 58, 237, 0.4), inset 6px 6px 12px rgba(255, 255, 255, 0.3), inset -6px -6px 12px rgba(0, 0, 0, 0.1)"
                    : "15px 15px 30px rgba(0, 0, 0, 0.1), inset 6px 6px 12px rgba(255, 255, 255, 0.9), inset -6px -6px 12px rgba(0, 0, 0, 0.05)"
            }}
            whileTap={{ scale: 0.95 }}
            disabled={isLoading}
            className={cn(
                isPrimary ? "clay-button-primary" : "clay-button",
                "font-extrabold py-5 px-10 rounded-3xl transition-all relative overflow-hidden group flex items-center justify-center gap-2",
                className
            )}
            {...props}
        >
            <AnimatePresence mode="wait">
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className={cn(
                            "w-6 h-6 border-3 rounded-full animate-spin shrink-0",
                            isPrimary ? "border-white/30 border-t-white" : "border-purple-200 border-t-purple-600"
                        )}
                    />
                )}
            </AnimatePresence>

            <div className="relative z-10 flex items-center gap-2 whitespace-nowrap tracking-tight">
                {children}
            </div>
        </motion.button>
    );
}
