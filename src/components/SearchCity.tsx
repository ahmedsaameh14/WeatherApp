export function SearchCity() {
  return (
    <div className="max-w-md mx-auto p-4">
      <div className="relative group">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Input Field */}
        <input 
          type="text" 
          placeholder="Search for a city..." 
          className="w-full bg-white pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-700 placeholder:text-slate-400 outline-none shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:shadow-md"
        />

        {/* Keyboard Shortcut (Optional Visual Detail) */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 border border-slate-200 rounded text-[10px] font-medium text-slate-400 bg-slate-50 uppercase">
            Enter
          </kbd>
        </div>
      </div>
      
    </div>
  )
}