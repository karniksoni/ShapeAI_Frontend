import { useState } from "react";

import { Dumbbell, Info, Flame, Target } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export default function Workouts() {
  const [group, setGroup] = useState<string>("all");
  const isLoading = false;

const workouts = [
  {
    id: 1,
    name: "Push Ups",
    description: "Classic chest exercise.",
    muscle_group: "Chest",
    difficulty: "Beginner",
    reps_sets: "3 x 15",
    calories_burned: 80,
    beginner_tip: "Keep your core tight.",
    image_url: ""
  },
  {
    id: 2,
    name: "Pull Ups",
    description: "Excellent back exercise.",
    muscle_group: "Back",
    difficulty: "Intermediate",
    reps_sets: "4 x 10",
    calories_burned: 100,
    beginner_tip: "Use resistance bands if needed.",
    image_url: ""
  },
  {
    id: 3,
    name: "Squats",
    description: "Best lower body exercise.",
    muscle_group: "Legs",
    difficulty: "Beginner",
    reps_sets: "4 x 15",
    calories_burned: 120,
    beginner_tip: "Keep knees aligned with toes.",
    image_url: ""
  }
].filter(
  (w) => group === "all" || w.muscle_group === group
);

  const muscleGroups = ["all", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core"];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            <Dumbbell className="text-primary w-8 h-8" /> Workout Library
          </h1>
          <p className="text-white/60 mt-1">Browse exercises and build your own routines.</p>
        </div>
        <div className="w-full md:w-64">
          <Select value={group} onValueChange={setGroup}>
            <SelectTrigger className="bg-background/50 border-white/20">
              <SelectValue placeholder="Filter by muscle group" />
            </SelectTrigger>
            <SelectContent>
              {muscleGroups.map(g => (
                <SelectItem key={g} value={g} className="capitalize">{g === "all" ? "All Muscle Groups" : g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <Skeleton
        key={i}
        className="h-64 rounded-2xl bg-white/5"
      />
    ))}
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {Array.isArray(workouts) && workouts.length > 0 ? (
      workouts.map((workout, idx) => (
        <motion.div
          key={workout.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05 }}
          className="glass-card rounded-2xl overflow-hidden flex flex-col group hover:border-primary/50 transition-colors"
        >
          <div className="h-48 bg-white/5 relative overflow-hidden flex items-center justify-center">
            {workout.image_url ? (
              <img
                src={workout.image_url}
                alt={workout.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
            ) : (
              <Dumbbell className="w-16 h-16 text-white/10" />
            )}

            <div className="absolute top-4 right-4 flex gap-2">
              <Badge
                variant="secondary"
                className="bg-black/50 backdrop-blur text-white border-none"
              >
                {workout.difficulty}
              </Badge>
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">
              {workout.name}
            </h3>

            <p className="text-sm text-white/60 mb-4 line-clamp-2">
              {workout.description}
            </p>

            <div className="mt-auto space-y-3">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Target className="w-4 h-4 text-primary" />
                {workout.muscle_group}
              </div>

              <div className="flex items-center gap-2 text-sm text-white/80">
                <Dumbbell className="w-4 h-4 text-accent" />
                {workout.reps_sets}
              </div>

              <div className="flex items-center gap-2 text-sm text-white/80">
                <Flame className="w-4 h-4 text-orange-500" />
                ~{workout.calories_burned} kcal
              </div>
            </div>

            {workout.beginner_tip && (
              <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />

                <p className="text-xs text-white/60 italic">
                  {workout.beginner_tip}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      ))
    ) : (
      <div className="col-span-full py-12 text-center text-white/50">
        No workouts found for this muscle group.
      </div>
    )}

  </div>
      )}
    </div>
  );
}
  
