import { useState } from "react";
import { Header } from "./components/Header"
import { SearchCity } from "./components/SearchCity";
import { WeatherCard } from "./components/WeatherCard";
import type { CityData } from "./types/CityData";

function App() {

  const [cities , setCities] = useState<CityData[]>([]);

  const handleAddCity = (city: CityData) => {
    setCities(prev => [...prev, city]);
  }

  const removeCity = (id: number) => {
    setCities(prev => prev.filter(city => city.id !== id));
};

  return (
    <>
      <Header />
      <SearchCity handleSelectCity={handleAddCity}/>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
      {cities.map((city) => (
        <WeatherCard key={city.id} city={city} onRemove={removeCity} />
      ))}
      </div>
    </>
  )
}

export default App
