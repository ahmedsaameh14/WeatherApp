import React, { useState , useRef } from "react";
import type { CityData, CityDataResponse } from "../types/CityData";

type Props = {
  handleSelectCity: (city: CityData) => void;
}

export function SearchCity({ handleSelectCity }: Props) {
  const [results, setResults] = useState<CityData[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;

    if (newQuery.length < 3) {
      setResults([]);
      return;
    }

    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${newQuery}`);
      const data: CityDataResponse = await response.json();
      setResults(data.results ?? []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleAddCityClike = (city: CityData) => {
    handleSelectCity(city);
    setResults([]);
    if(inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <div className="relative">
        {/* Search Input Group */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg
              className={`h-5 w-5 transition-colors ${isFocused ? 'text-blue-500' : 'text-slate-400'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <input
            type="text"
            onChange={handleSearch}
            ref={inputRef}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search for a city..."
            className="w-full bg-white pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-700 placeholder:text-slate-400 outline-none shadow-sm transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:shadow-md"
          />
        </div>

        {/* Floating Results List */}
        {isFocused && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-100 shadow-2xl z-50 overflow-hidden py-2 divide-y divide-slate-50">
            {results.map((result) => (
              <div
                key={result.id}
                onClick={() => handleAddCityClike(result)}
                className="w-full px-5 py-3 hover:bg-slate-50 flex items-center justify-between transition-colors cursor-pointer group"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {result.name}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {result.country}
                  </span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase">
                  {result.country_code}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}