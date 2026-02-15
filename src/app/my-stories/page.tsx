"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { StoryResponse } from "@/types";
import { BookOpen, Calendar, ChevronRight, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import GradientButton from "@/components/GradientButton";
import Loader from "@/components/Loader";

export default function MyStories() {
    const { data: session, status } = useSession();
    const [stories, setStories] = useState<StoryResponse[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (status === "authenticated") {
            fetchStories();
        } else if (status === "unauthenticated") {
            // Fallback to localStorage for unauthenticated users
            const saved = JSON.parse(localStorage.getItem("edustory_saved") || "[]");
            setStories(saved);
            setLoading(false);
        }
    }, [status]);

    const fetchStories = async () => {
        try {
            const response = await fetch("/api/stories");
            if (response.ok) {
                const data = await response.json();
                setStories(data.stories);
            }
        } catch (error) {
            console.error("Failed to fetch stories:", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteStory = async (id: string) => {
        if (session) {
            // Delete from database
            try {
                const response = await fetch(`/api/stories?id=${id}`, {
                    method: "DELETE",
                });
                if (response.ok) {
                    setStories(stories.filter(s => s.id !== id));
                }
            } catch (error) {
                console.error("Failed to delete story:", error);
            }
        } else {
            // Delete from localStorage
            const updated = stories.filter(s => s.id !== id);
            setStories(updated);
            localStorage.setItem("edustory_saved", JSON.stringify(updated));
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-6 py-12 max-w-5xl flex items-center justify-center min-h-[70vh]">
                <Loader />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-16 max-w-5xl">
            <div className="mb-14 text-center md:text-left">
                <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter">My Library</h1>
                <p className="text-lg text-slate-500 font-bold max-w-2xl">
                    {session
                        ? "Your personalized collection of sculpted learning experiences."
                        : "Browse your library of story-driven learning journeys. Sign in to sync across your devices!"}
                </p>
            </div>

            {stories.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 bg-white clay-card shadow-inner border-none rounded-[3rem] w-full max-w-4xl mx-auto shadow-purple-500/5">
                    <div className="w-24 h-24 bg-slate-50 rounded-[20px] clay-button flex items-center justify-center mb-8 text-slate-300">
                        <BookOpen size={48} />
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">No stories yet</h3>
                    <p className="text-xl text-slate-500 mb-12 font-bold max-w-md mx-auto text-center">Start by sculpturing your first educational narrative.</p>
                    <Link href="/dashboard">
                        <GradientButton className="h-20 px-16 text-xl shadow-2xl">
                            Create First Story
                        </GradientButton>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <AnimatePresence>
                        {stories.map((story, idx) => (
                            <motion.div
                                key={(story._id || story.id) as string}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
                            >
                                <GlassCard className="p-8 hover:scale-[1.02] transition-all duration-300 group relative clay-card shadow-purple-500/5">
                                    <button
                                        onClick={() => deleteStory((story._id || story.id) as string)}
                                        className="absolute top-6 right-6 p-3 rounded-[16px] bg-red-50 text-red-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 clay-button shadow-none active:scale-95 z-10"
                                        aria-label="Delete story"
                                    >
                                        <Trash2 size={20} />
                                    </button>

                                    <div className="mb-6">
                                        <div className="inline-flex px-4 py-1.5 rounded-[12px] text-xs font-black uppercase tracking-widest bg-purple-50 text-purple-700 clay-card shadow-inner mb-5">
                                            {story.level}
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 mb-3 pr-12 tracking-tight line-clamp-2">
                                            {story.title}
                                        </h3>
                                        <div className="flex items-center gap-5 text-sm text-slate-500 font-bold">
                                            <span className="flex items-center gap-2">
                                                <Calendar size={16} className="text-purple-400" />
                                                {new Date(story.createdAt).toLocaleDateString()}
                                            </span>
                                            <span className="text-slate-300">•</span>
                                            <span className="italic">#{story.topic}</span>
                                        </div>
                                    </div>

                                    <p className="text-slate-600 text-lg mb-8 line-clamp-3 leading-relaxed font-medium font-serif opacity-80">
                                        {story.story.substring(0, 150)}...
                                    </p>

                                    <div className="flex items-center justify-between pt-6 border-t-2 border-slate-50">
                                        <div className="px-4 py-1.5 rounded-[12px] bg-slate-50 text-slate-600 text-xs font-black uppercase tracking-widest clay-card shadow-inner">
                                            {story.quiz?.length || 0} Questions
                                        </div>
                                        <Link
                                            href={`/dashboard?story=${(story._id || story.id) as string}`}
                                            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-black text-base transition-all group/link"
                                        >
                                            Dive Back In
                                            <ChevronRight size={20} className="group-hover/link:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
