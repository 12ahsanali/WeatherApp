import React from "react";
import { useState } from "react";
const Header = () => {
  const [city, setcity] = useState("");
  const [weather,setweather] = useState({ cityName: "karachi", temp: "25", condition: "windy" });
   
  const handlesubmit=()=>
    {
      setcity("");
    }
  const fetchWeather = async () => {
    const Apikey = "8d01517163257391db66897b8e012bc4";
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Apikey}&units=metric`;
    const MainURL = await fetch(URL);
    const data = await MainURL.json();
    console.log(data);
    setweather({
      cityName: data.name,
      temp: data.main.temp,
      condition: data.weather[0].main,
    });
  };
  return (
    <>
      <div className="bg-gray-800 w-full h-16 flex items-center justify-center"></div>
      <div className="w-full flex items-center justify-center mt-4">
        <div className=" bg-gray-800 h-[500px] w-[400px] border-1 rounded-lg">
          <div className="container flex flex-col items-center  h-full">
            <h1 className="text-white text-2xl font-bold text-center ">
              WEATHER APP
            </h1>

            <label
              for="helper-text"
              className="block mt-6 mb-4 text-start w-full text-sm font-bold text-gray-900 dark:text-white"
            >
              Enter City Name
            </label>
            <input
              type="text"
              id="City"
              value={city}
              onChange={(e) => setcity(e.target.value)}
              aria-describedby=" helper-text-explanation"
              className=" bg-gray-50 border border-gray-300 
            text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[100%] p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Lahore"
              onClick={handlesubmit}
            />
            <button
              type="button"
              class="w-full text-white mt-5 bg-gradient-to-r from-sky-400 to-cyan-500 
  hover:from-sky-500 hover:to-cyan-600 
  focus:ring-4 focus:outline-none focus:ring-cyan-300 
  font-medium rounded-lg text-sm px-5 py-2.5 text-center my-2"
              onClick={fetchWeather}
            >
              Search
            </button>
            <hr className="my-5 border-2 border-white w-full" />

            <div>
              <h1 className="text-white text-2xl font-bold text-center">
                {weather.cityName}
              </h1>
              <p className="text-white text-lg font-semibold">Temperature: {weather.temp}°C</p>
              <p className="text-white text-lg font-semibold">
                Condition: {weather.condition}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
