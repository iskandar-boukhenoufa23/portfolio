"use client";

export default function HeroSection() {
  return (
    <div className="w-full h-full min-h-[320px] bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between font-mono text-left">
      {/* Code Window Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950/60 border-b border-slate-800/80">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[11px] text-slate-400 select-none">
          system_architecture.ts
        </span>
        <div className="w-10" />
      </div>

      {/* Code Body */}
      <div className="p-5 text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto">
        <p className="text-slate-500">// Initialize AI & Full-Stack pipeline</p>
        <p>
          <span className="text-purple-400">const</span> developer = &#123;
        </p>
        <p className="pl-4">
          name: <span className="text-emerald-400">&quot;Iskandar&quot;</span>,
        </p>
        <p className="pl-4">
          focus: [
          <span className="text-emerald-400">&quot;Full-Stack&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;AI Systems&quot;</span>],
        </p>
        <p className="pl-4">
          status:{" "}
          <span className="text-amber-400">
            &quot;Available for select projects&quot;
          </span>
          ,
        </p>
        <p>&#125;;</p>
        <br />
        <p>
          <span className="text-blue-400">async function</span>{" "}
          <span className="text-yellow-300">shipProduct</span>() &#123;
        </p>
        <p className="pl-4">
          <span className="text-purple-400">await</span> developer.
          <span className="text-cyan-300">buildIntelligentSystems</span>();
        </p>
        <p className="pl-4">
          <span className="text-purple-400">return</span>{" "}
          <span className="text-emerald-400">&quot;Production Ready&quot;</span>
          ;
        </p>
        <p>&#125;</p>
      </div>

      {/* Terminal Footer */}
      <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center text-[11px] text-cyan-400">
        <span className="mr-2 text-slate-500">&gt;</span>
        <span className="animate-pulse">_ system active</span>
      </div>
    </div>
  );
}
