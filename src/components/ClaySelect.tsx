"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClaySelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    label?: string;
    className?: string;
}

export default function ClaySelect({ value, onChange, options, label, className }: ClaySelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={cn("relative w-full space-y-3", className)} ref={containerRef}>
            {label && (
                <label className="text-sm font-black text-slate-700 ml-2 uppercase tracking-widest block">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full h-16 px-6 rounded-3xl bg-white clay-card shadow-inner flex items-center justify-between font-bold text-lg text-slate-800 transition-all active:scale-[0.98] outline-none"
            >
                <span className="truncate">{value}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "anticipate" }}
                >
                    <ChevronDown size={20} className="text-slate-400" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 5, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute z-50 w-full bg-white clay-card shadow-2xl rounded-3xl overflow-hidden py-3"
                    >
                        {options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    onChange(option);
                                    setIsOpen(false);
                                }}
                                className={cn(
                                    "w-full px-6 py-4 text-left font-bold text-lg transition-all",
                                    value === option
                                        ? "bg-purple-50 text-purple-700 border-l-8 border-purple-500 pl-4"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-purple-600"
                                )}
                            >
                                {option}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
