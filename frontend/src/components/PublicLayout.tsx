import { type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AIChat } from "./AIChat";

const mainClassName =
  "min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-100";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className={mainClassName}>
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
      <AIChat />
    </div>
  );
}
