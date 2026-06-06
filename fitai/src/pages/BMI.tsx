import { useState } from "react";
import { Calculator, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";

export default function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; category: string; color: string } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return;

    const bmi = w / (h * h);
    let category = "Normal weight";
    let color = "text-green-400";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-blue-400";
    } else if (bmi >= 25 && bmi < 29.9) {
      category = "Overweight";
      color = "text-orange-400";
    } else if (bmi >= 30) {
      category = "Obese";
      color = "text-red-400";
    }

    setResult({ bmi, category, color });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-lg">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center mx-auto mb-4">
          <Calculator className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">BMI Calculator</h1>
        <p className="text-white/60">Check your Body Mass Index quickly</p>
      </div>

      <div className="glass-card p-8 rounded-3xl">
        <form onSubmit={calculate} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="height" className="text-white/80">Height (cm)</Label>
            <Input 
              id="height" 
              type="number" 
              placeholder="e.g. 175" 
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="bg-background/50 h-12 text-lg"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="weight" className="text-white/80">Weight (kg)</Label>
            <Input 
              id="weight" 
              type="number" 
              placeholder="e.g. 70" 
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="bg-background/50 h-12 text-lg"
              required
            />
          </div>
          <Button type="submit" className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90">
            Calculate BMI
          </Button>
        </form>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 32 }}
              className="pt-8 border-t border-white/10 text-center"
            >
              <p className="text-white/60 mb-2 font-medium">Your Result</p>
              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="text-6xl font-black text-white">{result.bmi.toFixed(1)}</span>
                <Activity className={`w-8 h-8 ${result.color}`} />
              </div>
              <p className={`text-xl font-bold ${result.color}`}>{result.category}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
