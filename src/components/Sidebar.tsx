"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import {
    Sparkles,
    BookOpen,
    PlusCircle,
    LogOut,
    User as UserIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { label: "New Story", icon: PlusCircle, href: "/dashboard" },
    { label: "My Stories", icon: BookOpen, href: "/my-stories" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();

    // Hide sidebar on auth pages and landing page
    if (pathname === "/" || pathname === "/login" || pathname === "/signup") {
        return null;
    }

    return (
        <div className="w-72 h-[calc(100vh-2rem)] bg-white clay-card m-4 flex flex-col fixed left-0 top-0 z-50">
            <div className="flex items-center gap-4 px-8 py-12">
                <motion.div
                    animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="w-12 h-12 bg-purple-100 clay-button rounded-[20px] flex items-center justify-center text-purple-600 shadow-purple-500/10"
                >
                    <Sparkles size={24} />
                </motion.div>
                <h1 className="text-2xl font-black tracking-tighter text-slate-900">EduStory</h1>
            </div>

            <nav className="flex-1 px-5 space-y-3">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.95 }}
                                className={cn(
                                    "flex items-center gap-4 px-6 py-4 rounded-[24px] transition-all duration-300",
                                    isActive
                                        ? "clay-card bg-purple-50 text-purple-700 shadow-purple-500/5 font-bold"
                                        : "text-slate-600 hover:bg-slate-50 font-medium"
                                )}
                            >
                                <item.icon size={22} className={cn(isActive ? "text-purple-600" : "text-slate-400")} />
                                <span className="text-base tracking-tight">{item.label}</span>
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            {session?.user && (
                <div className="p-6 mt-auto">
                    <div className="flex items-center gap-4 px-5 py-4 rounded-[30px] bg-slate-50 clay-card shadow-inner mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white text-sm font-black shadow-lg">
                            {session.user.name?.charAt(0).toUpperCase() || <UserIcon size={18} />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                                {session.user.name}
                            </p>
                            <p className="text-xs text-slate-500 font-medium truncate">
                                {session.user.email}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 clay-button-brand-logout text-sm font-black active:scale-95 group transition-all"
                        data-style-v="website-purple"
                    >
                        <LogOut size={18} className="transition-transform group-hover:-translate-x-1" />
                        <span>Sign Out</span>
                    </button>
                </div>
            )}
        </div>
    );
}
