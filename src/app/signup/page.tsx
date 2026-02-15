"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Mail, Lock, User, Loader2, ArrowRight } from "lucide-react";
import GradientButton from "@/components/GradientButton";

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // Create user
            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Failed to create account");
                setLoading(false);
                return;
            }

            // Auto-login after signup
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError(result.error);
            } else {
                router.push("/dashboard");
                router.refresh();
            }
        } catch (err: any) {
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center py-20 px-6 bg-[#f8fafc]">
            {/* Premium Mesh Background */}
            <div className="mesh-container">
                <div className="mesh-blob w-[600px] h-[600px] bg-purple-200/50 -top-[10%] -left-[10%]" style={{ animationDelay: '0s' }}></div>
                <div className="mesh-blob w-[500px] h-[500px] bg-indigo-200/50 top-[20%] -right-[5%]" style={{ animationDelay: '-5s' }}></div>
                <div className="mesh-blob w-[700px] h-[700px] bg-pink-100/40 -bottom-[20%] left-[20%]" style={{ animationDelay: '-10s' }}></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
                className="w-full max-w-lg z-10"
            >
                {/* Main Auth Card */}
                <div className="clay-card-purple p-12 shadow-2xl relative overflow-visible">
                    {/* Floating Logo Decoration */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-white rounded-[32px] clay-card flex items-center justify-center shadow-xl">
                        <motion.div
                            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        >
                            <Sparkles size={48} className="text-purple-600" />
                        </motion.div>
                    </div>

                    <div className="mt-8 text-center mb-12">
                        <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter italic">EduStory</h1>
                        <p className="text-xl text-slate-600 font-bold opacity-80">Join the Journey</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mb-8 p-5 rounded-3xl bg-red-100 border-2 border-red-200 text-red-700 font-bold text-center"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name Input */}
                        <div className="space-y-3">
                            <label className="text-sm font-black text-slate-700 ml-3 flex items-center gap-2 uppercase tracking-widest">
                                <User size={16} className="text-purple-600" />
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full h-16 px-6 rounded-3xl bg-white clay-card shadow-inner outline-none transition-all placeholder:text-slate-400 font-bold text-lg focus:scale-[1.02]"
                                placeholder="Your name"
                            />
                        </div>

                        {/* Email Input */}
                        <div className="space-y-3">
                            <label className="text-sm font-black text-slate-700 ml-3 flex items-center gap-2 uppercase tracking-widest">
                                <Mail size={16} className="text-purple-600" />
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full h-16 px-6 rounded-3xl bg-white clay-card shadow-inner outline-none transition-all placeholder:text-slate-400 font-bold text-lg focus:scale-[1.02]"
                                placeholder="your@email.com"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="space-y-3">
                            <label className="text-sm font-black text-slate-700 ml-3 flex items-center gap-2 uppercase tracking-widest">
                                <Lock size={16} className="text-purple-600" />
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                className="w-full h-16 px-6 rounded-3xl bg-white clay-card shadow-inner outline-none transition-all placeholder:text-slate-400 font-bold text-lg focus:scale-[1.02]"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* Action Button */}
                        <div className="pt-4">
                            <GradientButton
                                type="submit"
                                isLoading={loading}
                                className="h-20 w-full text-xl shadow-xl shadow-purple-500/10"
                            >
                                Create Account <ArrowRight size={24} className="ml-2" />
                            </GradientButton>
                        </div>
                    </form>

                    {/* Navigation Links */}
                    <div className="mt-12 space-y-6">
                        <p className="text-center text-slate-500 font-bold text-lg">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="text-purple-600 hover:text-purple-700 transition-colors border-b-2 border-purple-200 hover:border-purple-600"
                            >
                                Sign in
                            </Link>
                        </p>

                        <div className="pt-6 border-t-2 border-white/50">
                            <Link
                                href="/"
                                className="flex items-center justify-center gap-2 text-slate-500 hover:text-slate-800 font-bold transition-all hover:-translate-x-1"
                            >
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
