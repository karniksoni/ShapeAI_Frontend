import { Link } from "wouter";
import { motion } from "framer-motion";
import { Activity, Brain, Dumbbell, Zap, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-hidden bg-background">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="container relative mx-auto px-4 pt-20 pb-32 flex flex-col items-center justify-center min-h-[calc(100dvh-4rem)]">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card mb-8 text-sm font-medium text-white/80"
        >
          <Zap className="w-4 h-4 text-accent" />
          <span>Next-generation AI fitness planning</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-center tracking-tight max-w-4xl text-white mb-6"
        >
          Train smarter with <span className="text-gradient">Intelligence.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-center text-white/60 max-w-2xl mb-12"
        >
          Your personal AI trainer and nutritionist. Generate hyper-personalized workout routines and diet plans tailored precisely to your body, goals, and lifestyle.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link href="/planner" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-white/90 h-14 px-8 text-lg rounded-full font-bold group">
              Generate Plan
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/workouts" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full font-bold border-white/20 text-white hover:bg-white/10">
              Explore Workouts
            </Button>
          </Link>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full max-w-5xl"
        >
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI-Powered</h3>
            <p className="text-white/60 text-sm">Advanced models process your unique stats to build the perfect physiological routine.</p>
          </div>
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent pointer-events-none" />
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-4 relative z-10">
              <Dumbbell className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 relative z-10">Adaptive Workouts</h3>
            <p className="text-white/60 text-sm relative z-10">Dynamic sets and reps that scale with your progress and respect injury blockers.</p>
          </div>
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Progress Tracking</h3>
            <p className="text-white/60 text-sm">Log workouts, track weight trends, and maintain streaks with beautiful analytics.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
