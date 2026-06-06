import { History as HistoryIcon } from "lucide-react";

export default function History() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
          <HistoryIcon className="text-primary w-8 h-8" />
          Plan History
        </h1>

        <p className="text-white/60 mt-1">
          History feature requires backend integration.
        </p>
      </div>

      <div className="glass-card p-10 rounded-2xl text-center">
        <h2 className="text-xl font-semibold">
          No Saved Plans
        </h2>

        <p className="text-white/50 mt-2">
          Backend API is currently disabled.
        </p>
      </div>
    </div>
  );
}