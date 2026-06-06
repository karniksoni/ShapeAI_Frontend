import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Toaster } from "@/components/ui/toaster";

function Footer() {
  return (
    <footer className="border-t border-white/5 py-6 mt-auto glass-panel">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} ShapeAI. Redefining human potential.
        </p>

        <div className="flex items-center gap-2 text-xs text-white/40">
          <span>System Status:</span>

          <div className="flex items-center gap-1.5 bg-black/20 px-2 py-1 rounded-full border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
      <Toaster />
    </div>
  );
}