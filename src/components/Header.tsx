export function Header() {
  return (
    <header className="relative py-10 px-6 text-center overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-400/20 blur-[100px] rounded-full -z-10" />
      
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Weather<span className="text-blue-600">App</span>
        </h1>
        
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-slate-500 text-lg md:text-xl font-medium max-w-md leading-relaxed">
            Real-time weather updates for your favourite city
          </h3>

          {/* Live Status Container */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            
            {/* Live Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Live
            </div>

            {/* Refresh Interval Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              15s
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}