import { useEffect, useState } from "react";
import type { CityData } from "../types/CityData";
import type { WeatherData } from "../types/WeatherData";

export function WeatherCard({
    city,
    onRemove,
}: {
    city: CityData;
    onRemove: (id: number) => void;
}) {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`
                );

                const data: WeatherData = await response.json();
                setWeather(data);
                setLastUpdated(new Date());
            } catch (error) {
                console.error("Weather fetch error:", error);
            }
        };

        fetchWeather();

        const interval = setInterval(fetchWeather, 15000);

        return () => clearInterval(interval);
    }, [city.latitude, city.longitude]);

    return (
        <div className="relative w-full sm:max-w-sm bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 group overflow-hidden">
            
            {/* Header / Background Detail */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="p-7">
                {/* ❌ Delete Button & Live Badge Container */}
                <div className="absolute top-6 right-6 flex items-center gap-2">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider rounded-lg border border-blue-100">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                        Live
                    </span>
                    <button
                        onClick={() => onRemove(city.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 border border-slate-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* City Info */}
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors">
                        {city.name}
                    </h2>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
                        {city.country}
                    </p>
                </div>

                {weather ? (
                    <>
                        {/* Temperature Display */}
                        <div className="flex items-baseline gap-1 mb-8">
                            <span className="text-6xl font-black text-slate-900 tracking-tighter">
                                {Math.round(weather.current_weather.temperature)}
                            </span>
                            <span className="text-2xl font-bold text-blue-500">
                                {weather.current_weather_units.temperature}
                            </span>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 gap-3">
                            <div className="flex items-center justify-between bg-slate-50/50 rounded-2xl p-4 border border-slate-100 group-hover:bg-white transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tight">Wind Speed</span>
                                </div>
                                <span className="text-sm font-black text-slate-700">
                                    {weather.current_weather.windspeed} <span className="text-[10px] text-slate-400 font-medium">{weather.current_weather_units.windspeed}</span>
                                </span>
                            </div>
                        </div>

                        {/* Footer Sync */}
                        <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Auto-Sync 15s</span>
                            <p className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                                {lastUpdated?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="w-10 h-10 border-4 border-blue-50 border-t-blue-500 rounded-full animate-spin mb-4" />
                        <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                            Fetching Data
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}