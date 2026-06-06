import { useEffect } from "react";
import { useLocation } from "wouter";
import { getGeneratedPlanStore, clearGeneratedPlanStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dumbbell, Utensils, Download, Save, CheckCircle, Activity, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";


export default function PlanResult() {
  const [, setLocation] = useLocation();
  const { plan, input } = getGeneratedPlanStore();
  
  const { toast } = useToast();
  

  useEffect(() => {
    if (!plan) {
      setLocation("/planner");
    }
  }, [plan, setLocation]);

  if (!plan) return null;

  const handleSave = async () => {
  try {
    await axios.post("http://localhost:8080/api/plans/save", {
      title: `${input?.primary_goal} Plan - ${new Date().toLocaleDateString()}`,
      goal: input?.goal || "Fitness",
      plan_text: plan.plan_text,
      workout_section: plan.workout_section,
      diet_section: plan.diet_section,
      bmi: plan.bmi,
      daily_calories: plan.daily_calories,
    });

    toast({
      title: "Plan Saved Successfully!",
    });

    clearGeneratedPlanStore();
    setLocation("/history");
  } catch (error) {
    toast({
      title: "Failed to save plan",
      variant: "destructive",
    });
  }
};
  const handleDownload = () => {
    const content = `FITAI GENERATED PLAN\n\nOVERVIEW:\n${plan.plan_text}\n\nWORKOUT:\n${plan.workout_section}\n\nDIET:\n${plan.diet_section}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ShapeAI-Plan.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-2">
            <CheckCircle className="text-primary w-8 h-8" /> Your AI Plan is Ready
          </h1>
          <p className="text-white/60 mt-1">Personalized based on your unique profile.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/20" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" /> Download
          </Button>
          <Button
  className="bg-primary hover:bg-primary/90"
  onClick={handleSave}
>
  <Save className="w-4 h-4 mr-2" />
  Save Plan
</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center">
          <Activity className="w-8 h-8 text-accent mb-2" />
          <span className="text-2xl font-bold">{plan.bmi?.toFixed(1) || "N/A"}</span>
          <span className="text-sm text-white/60 text-center">Estimated BMI</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center">
          <Utensils className="w-8 h-8 text-primary mb-2" />
          <span className="text-2xl font-bold">{plan.daily_calories || "N/A"}</span>
          <span className="text-sm text-white/60 text-center">Daily Calories</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center">
          <Dumbbell className="w-8 h-8 text-blue-400 mb-2" />
          <span className="text-2xl font-bold capitalize">{input?.goal}</span>
          <span className="text-sm text-white/60 text-center">Primary Goal</span>
        </motion.div>
      </div>

      <div className="space-y-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Activity className="w-5 h-5 text-accent"/> Overview</h2>
          <div className="prose prose-invert max-w-none text-white/80 whitespace-pre-wrap">
            {plan.plan_text}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Dumbbell className="w-5 h-5 text-primary"/> Training Protocol</h2>
          <div className="prose prose-invert max-w-none text-white/80 whitespace-pre-wrap">
            {plan.workout_section}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-6 rounded-2xl border-l-4 border-l-accent">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Utensils className="w-5 h-5 text-accent"/> Nutrition Protocol</h2>
          <div className="prose prose-invert max-w-none text-white/80 whitespace-pre-wrap">
            {plan.diet_section}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
