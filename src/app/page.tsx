"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import GradientButton from "@/components/GradientButton";
import { Sparkles, ArrowRight, BrainCircuit, PenTool, Lightbulb } from "lucide-react";

export default function LandingPage() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] } }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-[#f8fafc]">
      {/* Premium Mesh Background */}
      <div className="mesh-container">
        <div className="mesh-blob w-[600px] h-[600px] bg-purple-200/50 -top-[10%] -left-[10%]" style={{ animationDelay: '0s' }}></div>
        <div className="mesh-blob w-[500px] h-[500px] bg-indigo-200/50 top-[20%] -right-[5%]" style={{ animationDelay: '-5s' }}></div>
        <div className="mesh-blob w-[700px] h-[700px] bg-pink-100/40 -bottom-[20%] left-[20%]" style={{ animationDelay: '-10s' }}></div>
      </div>

      {/* Hero Section */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="text-center max-w-5xl z-10 pt-20"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-3xl bg-white border-4 border-white shadow-xl mb-12"
        >
          <Sparkles size={20} className="text-purple-600 animate-pulse" />
          <span className="text-sm font-black text-slate-800 tracking-wider uppercase">Story-Driven Learning</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-7xl md:text-[9rem] font-black text-slate-900 mb-10 tracking-tighter leading-[0.85] drop-shadow-sm"
        >
          Sculpt Your <br />
          Learning <br />
          <span className="gradient-text italic">Journey.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-xl md:text-2xl text-slate-600 mb-16 max-w-3xl mx-auto leading-relaxed font-bold opacity-90"
        >
          We weave complex topics into immersive narratives and tactile, interactive
          learning experiences. Because the most powerful way to learn is through story.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
        >
          <Link href="/dashboard">
            <GradientButton className="h-24 px-16 text-2xl shadow-xl hover:scale-105 active:scale-90">
              Start Building <ArrowRight size={28} className="ml-2" />
            </GradientButton>
          </Link>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={container}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-40 mb-32 max-w-6xl w-full"
        >
          <FeatureCard
            icon={<BrainCircuit className="text-purple-700" size={40} />}
            title="Sculpted Stories"
            description="Weave complex topics into high-definition, playful narratives that make learning stick."
            delay={0.4}
            type="purple"
          />
          <FeatureCard
            icon={<PenTool className="text-indigo-700" size={40} />}
            title="Tactile Paths"
            description="Learning experiences that feel real. Structured story flows designed to keep you focused."
            delay={0.5}
            type="indigo"
          />
          <FeatureCard
            icon={<Lightbulb className="text-pink-700" size={40} />}
            title="Interactive Recalls"
            description="Dynamic quizzes with a tactile touch. Reinforce your knowledge through playful challenges."
            delay={0.6}
            type="pink"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay, type }: { icon: React.ReactNode, title: string, description: string, delay: number, type: 'purple' | 'indigo' | 'pink' }) {
  const types = {
    purple: "clay-card-purple",
    indigo: "clay-card-indigo",
    pink: "clay-card-pink"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1, ease: [0.175, 0.885, 0.32, 1.275] }}
      whileHover={{ y: -20, rotate: 2, transition: { duration: 0.3 } }}
      className={`p-12 ${types[type]} rounded-[3rem] transition-all duration-500 cursor-default group text-left`}
    >
      <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center mb-10 shadow-lg group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-3xl font-black text-slate-800 mb-5 tracking-tight">{title}</h3>
      <p className="text-xl text-slate-700/80 leading-relaxed font-bold">{description}</p>
    </motion.div>
  );
}
