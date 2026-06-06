import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, ArrowRight, ArrowLeft, Loader2, Target, HeartPulse, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import { setGeneratedPlanStore } from "@/lib/store";

const injuryOptions = [
  "Lower Back Pain", "Knee Pain", "Shoulder Pain", "Sciatica", "Asthma", "Neck Stiffness", "None"
];

const plannerSchema = z.object({
  age: z.coerce.number().min(16).max(100),
  weight: z.coerce.number().min(30).max(300),
  height: z.coerce.number().min(100).max(250),
  gender: z.enum(["Male", "Female", "Other"]),
  goal: z.enum(["Muscle Gain", "Fat Loss"]),
  primary_goal: z.enum(["Build Muscle", "Fat Loss", "Strength", "Endurance", "Mobility", "Athletic Transformation", "Belly Fat Reduction"]),
  activity_level: z.enum(["Sedentary", "Lightly Active", "Moderately Active", "Very Active"]),
  daily_time_commitment: z.enum(["20 mins/day", "30 mins/day", "1 hour/day", "2 hours/day"]),
  dietary_preference: z.string().min(2),
  food_consumption: z.enum(["Vegetarian", "Eggetarian", "Non-Vegetarian", "Vegan", "Keto", "High Protein", "Jain Diet", "Gluten-Free", "Low Carb", "South Indian", "North Indian"]),
  fitness_ability_level: z.enum(["Beginner", "Intermediate", "Advanced", "Athletic"]),
  injury_blockers: z.array(z.string()).min(1, "Select at least one option")
});

type PlannerFormValues = z.infer<typeof plannerSchema>;

const STEPS = [
  { id: 1, title: "Personal Info",  icon: Activity },
  { id: 2, title: "Goals",          icon: Target },
  { id: 3, title: "Lifestyle",      icon: HeartPulse },
  { id: 4, title: "Diet",           icon: Activity },
  { id: 5, title: "Fitness",        icon: Dumbbell },
];

export default function Planner() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  // useGeneratePlan() sends POST /api/plans/generate → backend/routes/plans.ts
  

 // DEFAULT VALUES — what's pre-filled when the form loads
  const form = useForm<PlannerFormValues>({
    resolver: zodResolver(plannerSchema),
    defaultValues: {
      age:                      25,
      weight:                   70,
      height:                   175,
      gender:                   "Male",
      goal:                     "Muscle Gain",
      primary_goal:             "Build Muscle",
      activity_level:           "Moderately Active",
      daily_time_commitment:    "1 hour/day",
      dietary_preference:       "Standard",
      food_consumption:         "Non-Vegetarian",
      fitness_ability_level:    "Intermediate",
      injury_blockers:         ["None"],
    },
  });

  const nextStep = async () => {
    const fields = getFieldsForStep(step);
    const isValid = await form.trigger(fields as any);
    if (isValid) setStep((s) => Math.min(s + 1, 5));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  function getFieldsForStep(s: number) {
    switch (s) {
      case 1: return ["age", "weight", "height", "gender"];
      case 2: return ["goal", "primary_goal"];
      case 3: return ["activity_level", "daily_time_commitment"];
      case 4: return ["dietary_preference", "food_consumption"];
      case 5: return ["fitness_ability_level", "injury_blockers"];
      default: return [];
    }
  }

  const [isGenerating, setIsGenerating] = useState(false);

const onSubmit = async (data: PlannerFormValues) => {
  try {
    setIsGenerating(true);

    const response = await axios.post(
      "http://localhost:8080/api/plans/generate",
      data
    );

    setGeneratedPlanStore(response.data, data);

    setLocation("/plan-result");
  } catch (error) {
    console.error("Plan generation failed:", error);
    alert("Failed to generate plan");
  } finally {
    setIsGenerating(false);
  }
};
  if (isGenerating) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-20 h-20 rounded-full border-4 border-primary border-t-accent mb-8"
        />
        <h2 className="text-2xl font-bold mb-4">Synthesizing Your Plan</h2>
        <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 15, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
        <p className="mt-6 text-white/60">Analyzing biometrics and generating optimal protocols...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Build Your Plan</h1>
        <div className="flex items-center gap-2">
          {STEPS.map((s) => (
            <div key={s.id} className="flex-1 flex items-center">
              <div className={`h-2 flex-1 rounded-full transition-colors ${step >= s.id ? 'bg-primary' : 'bg-white/10'}`} />
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm text-white/60">Step {step} of 5: {STEPS[step-1].title}</div>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {step === 1 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl><Input type="number" {...field} className="bg-background/50" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="weight"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Weight (kg)</FormLabel>
                            <FormControl><Input type="number" {...field} className="bg-background/50" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="height"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Height (cm)</FormLabel>
                            <FormControl><Input type="number" {...field} className="bg-background/50" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>General Goal</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select goal" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Muscle Gain">Muscle Gain</SelectItem>
                              <SelectItem value="Fat Loss">Fat Loss</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="primary_goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Specific Focus</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select focus" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Build Muscle">Build Muscle</SelectItem>
                              <SelectItem value="Fat Loss">Fat Loss</SelectItem>
                              <SelectItem value="Strength">Strength</SelectItem>
                              <SelectItem value="Endurance">Endurance</SelectItem>
                              <SelectItem value="Mobility">Mobility</SelectItem>
                              <SelectItem value="Athletic Transformation">Athletic Transformation</SelectItem>
                              <SelectItem value="Belly Fat Reduction">Belly Fat Reduction</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="activity_level"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Activity Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select level" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Sedentary">Sedentary</SelectItem>
                              <SelectItem value="Lightly Active">Lightly Active</SelectItem>
                              <SelectItem value="Moderately Active">Moderately Active</SelectItem>
                              <SelectItem value="Very Active">Very Active</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="daily_time_commitment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time Commitment per Day</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select time" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="20 mins/day">20 mins/day</SelectItem>
                              <SelectItem value="30 mins/day">30 mins/day</SelectItem>
                              <SelectItem value="1 hour/day">1 hour/day</SelectItem>
                              <SelectItem value="2 hours/day">2 hours/day</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="food_consumption"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Diet Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select diet" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                              <SelectItem value="Eggetarian">Eggetarian</SelectItem>
                              <SelectItem value="Non-Vegetarian">Non-Vegetarian</SelectItem>
                              <SelectItem value="Vegan">Vegan</SelectItem>
                              <SelectItem value="Keto">Keto</SelectItem>
                              <SelectItem value="High Protein">High Protein</SelectItem>
                              <SelectItem value="Jain Diet">Jain Diet</SelectItem>
                              <SelectItem value="Gluten-Free">Gluten-Free</SelectItem>
                              <SelectItem value="Low Carb">Low Carb</SelectItem>
                              <SelectItem value="South Indian">South Indian</SelectItem>
                              <SelectItem value="North Indian">North Indian</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="dietary_preference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Preferences or Allergies</FormLabel>
                          <FormControl><Input {...field} placeholder="e.g. Standard, No nuts, Lactose free" className="bg-background/50" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="fitness_ability_level"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fitness Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-background/50"><SelectValue placeholder="Select level" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Beginner">Beginner</SelectItem>
                              <SelectItem value="Intermediate">Intermediate</SelectItem>
                              <SelectItem value="Advanced">Advanced</SelectItem>
                              <SelectItem value="Athletic">Athletic</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="injury_blockers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Injuries or Blockers</FormLabel>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {injuryOptions.map(opt => {
                              const isSelected = field.value.includes(opt);
                              return (
                                <button
                                  type="button"
                                  key={opt}
                                  onClick={() => {
                                    if (opt === "None") {
                                      field.onChange(["None"]);
                                    } else {
                                      const newValue = field.value.filter(v => v !== "None");
                                      if (isSelected) field.onChange(newValue.filter(v => v !== opt));
                                      else field.onChange([...newValue, opt]);
                                    }
                                  }}
                                  className={`px-3 py-1 text-sm rounded-full border transition-colors ${isSelected ? 'bg-primary border-primary text-white' : 'bg-transparent border-white/20 text-white/60 hover:border-white/40'}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 flex items-center justify-between border-t border-white/10">
              <Button type="button" variant="ghost" onClick={prevStep} disabled={step === 1} className="text-white/60">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              
              {step < 5 ? (
                <Button type="button" onClick={nextStep} className="bg-white text-black hover:bg-white/90">
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" className="bg-gradient-to-r from-primary to-accent text-white border-0">
                  Generate My Plan
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
