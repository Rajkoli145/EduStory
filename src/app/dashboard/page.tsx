"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import StoryDisplay from "@/components/StoryDisplay";
import QuizSection from "@/components/QuizSection";
import Loader from "@/components/Loader";
import ClaySelect from "@/components/ClaySelect";
import { EducationLevel, Tone, StoryResponse } from "@/types";
import { Sparkles, Wand2 } from "lucide-react";

export default function Dashboard() {
    const [topic, setTopic] = useState("");
    const [level, setLevel] = useState<EducationLevel>("Intermediate");
    const [tone, setTone] = useState<Tone>("Storytelling");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<StoryResponse | null>(null);

    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setLoading(true);
        setResult(null);
        try {
            const response = await axios.post("/api/generate", { topic, level, tone });
            setResult(response.data);

            // Save to localStorage
            const saved = JSON.parse(localStorage.getItem("edustory_saved") || "[]");
            localStorage.setItem("edustory_saved", JSON.stringify([response.data, ...saved]));

            // Scroll to result
            setTimeout(() => {
                document.getElementById("story-result")?.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-16 max-w-5xl">
            <div className="mb-14">
                <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter">Create a Story</h1>
                <p className="text-lg text-slate-500 font-bold">Enter a topic and let EduStory sculpt an immersive learning experience.</p>
            </div>

            <GlassCard className="mb-14 clay-card-purple shadow-purple-500/5">
                <div className="space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-6 space-y-3">
                            <label className="text-sm font-black text-slate-700 ml-2 flex items-center gap-2 uppercase tracking-widest">
                                <Sparkles size={16} className="text-purple-600" />
                                Learning Topic
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Quantum Physics, History of Sushi..."
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                className="w-full h-16 px-6 rounded-3xl bg-white clay-card shadow-inner outline-none transition-all placeholder:text-slate-400 font-bold text-lg focus:scale-[1.01]"
                            />
                        </div>

                        <div className="lg:col-span-3">
                            <ClaySelect
                                label="Education Level"
                                value={level}
                                onChange={(val) => setLevel(val as EducationLevel)}
                                options={["Beginner", "Intermediate", "Advanced"]}
                            />
                        </div>

                        <div className="lg:col-span-3">
                            <ClaySelect
                                label="Narrative Tone"
                                value={tone}
                                onChange={(val) => setTone(val as Tone)}
                                options={["Storytelling", "Fun", "Conversational", "Serious"]}
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t-4 border-white/50 flex justify-center sm:justify-start">
                    <GradientButton
                        onClick={handleGenerate}
                        isLoading={loading}
                        className="h-20 px-14 text-xl w-full sm:w-auto"
                    >
                        <Wand2 size={24} className="shrink-0" />
                        Generate Magic
                    </GradientButton>
                </div>
            </GlassCard>

            <AnimatePresence mode="wait">
                {loading && <Loader />}
                {result && (
                    <motion.div
                        id="story-result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
                        className="space-y-16 pb-32"
                    >
                        <StoryDisplay result={result} />
                        <QuizSection quiz={result.quiz} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
