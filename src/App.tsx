import { useEffect } from "react"
import { Header } from "./components/Header"
import type { CityDataResponse } from "./types/CityData";
import type { WeatherData } from "./types/WeatherData";
import { SearchCity } from "./components/SearchCity";

function App() {

  useEffect(() => {
    const fetchCityData = async () => {
      const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.06263&longitude=31.24967&current_weather=true");
      const data: WeatherData = await response.json()
      console.log(data.current_weather.temperature);
    }
    fetchCityData();
  }, [])

  return (
    <>
      <Header />
      <SearchCity />
    </>
  )
}

export default App
