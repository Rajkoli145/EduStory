import { useState, useRef } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { StoryResponse } from "@/types";
import { BookMarked, Share2, Bookmark, Play, Pause, Loader2, Volume2 } from "lucide-react";

interface StoryDisplayProps {
    result: StoryResponse;
}

export default function StoryDisplay({ result }: StoryDisplayProps) {
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [audioLoading, setAudioLoading] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const handleListen = async () => {
        // If audio already exists, toggle play/pause
        if (audioUrl) {
            if (isPlaying) {
                audioRef.current?.pause();
                setIsPlaying(false);
            } else {
                audioRef.current?.play();
                setIsPlaying(true);
            }
            return;
        }

        // Generate new audio
        setAudioLoading(true);
        setError(null);

        try {
            console.log("[Frontend] Requesting TTS audio...");
            const response = await fetch("/api/tts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text: result.story,
                    tone: result.tone // Pass the tone for dynamic voice selection
                }),
            });

            console.log("[Frontend] Response status:", response.status);
            console.log("[Frontend] Response ok:", response.ok);

            if (!response.ok) {
                const errorData = await response.json();
                console.error("[Frontend] Error response:", errorData);
                throw new Error(errorData.error || errorData.details || "Failed to generate audio");
            }

            // Convert response to blob
            console.log("[Frontend] Converting to audio blob...");
            const audioBlob = await response.blob();
            console.log("[Frontend] Audio blob size:", audioBlob.size, "bytes");

            const url = URL.createObjectURL(audioBlob);
            setAudioUrl(url);
            setIsPlaying(true);

            // Wait for next tick to ensure audioRef is updated
            setTimeout(() => {
                audioRef.current?.play();
            }, 100);

            console.log("[Frontend] Audio ready to play!");
        } catch (err: any) {
            console.error("Audio generation failed:", err);
            setError(err.message || "Failed to generate audio");
        } finally {
            setAudioLoading(false);
        }
    };

    return (
        <GlassCard className="p-0 overflow-hidden shadow-2xl clay-card">
            <div className="bg-purple-100 p-10 relative clay-card-purple rounded-b-[40px] shadow-none">
                <div className="absolute top-10 right-10 flex gap-4">
                    <button className="p-3 rounded-2xl bg-white/40 hover:bg-white/60 transition-all clay-button shadow-none active:scale-95">
                        <Bookmark size={22} className="text-purple-700" />
                    </button>
                    <button className="p-3 rounded-2xl bg-white/40 hover:bg-white/60 transition-all clay-button shadow-none active:scale-95">
                        <Share2 size={22} className="text-purple-700" />
                    </button>
                </div>

                <div className="flex items-center gap-3 mb-6">
                    <div className="px-5 py-2 rounded-2xl bg-white clay-card shadow-inner flex items-center gap-2">
                        <BookMarked size={18} className="text-purple-600" />
                        <span className="text-xs font-black uppercase tracking-widest text-slate-800">
                            {result.level} • {result.tone}
                        </span>
                    </div>
                </div>

                <h2 className="text-4xl font-black mb-4 text-slate-900 tracking-tighter drop-shadow-sm">{result.title}</h2>
                <div className="flex flex-wrap items-center justify-between w-full gap-6">
                    <div className="flex items-center gap-3 text-slate-700 text-sm font-black italic">
                        <span className="px-4 py-1.5 rounded-xl bg-white clay-card shadow-inner">{result.topic}</span>
                    </div>

                    <button
                        onClick={handleListen}
                        disabled={audioLoading}
                        className="flex items-center gap-3 px-8 py-3 rounded-2xl bg-white text-purple-700 font-black text-base clay-button shadow-purple-500/5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {audioLoading ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : isPlaying ? (
                            <Pause size={24} />
                        ) : (
                            <Play size={24} />
                        )}
                        <span>
                            {audioLoading ? "Sculpting Voice..." : isPlaying ? "Pause" : "Listen to Story"}
                        </span>
                    </button>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-5 rounded-2xl bg-white clay-card-pink text-red-600 font-bold text-sm shadow-inner"
                    >
                        ⚠️ {error}
                    </motion.div>
                )}

                {audioUrl && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-10 p-6 rounded-3xl bg-white clay-card shadow-inner flex items-center gap-6"
                    >
                        <Volume2 size={24} className="text-purple-600" />
                        <audio
                            ref={audioRef}
                            src={audioUrl}
                            onEnded={() => setIsPlaying(false)}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            className="w-full h-10 brightness-105"
                            controls
                        />
                    </motion.div>
                )}
            </div>

            <div className="p-12 bg-white">
                <div className="prose prose-slate max-w-none prose-lg">
                    {result.story.split('\n\n').map((paragraph, idx) => (
                        <motion.p
                            key={idx}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 * idx, duration: 0.8, ease: "easeOut" }}
                            className="text-xl leading-[1.8] text-slate-800 mb-10 last:mb-0 font-medium"
                        >
                            {paragraph}
                        </motion.p>
                    ))}
                </div>
            </div>
        </GlassCard>
    );
}
