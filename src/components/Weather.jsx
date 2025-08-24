import React, { useEffect, useState } from "react";

const Weather = () => {
    const [inputCity, setInputCity] = useState("")
    const [city, setCity] = useState("")
    const [weather, setWeather] = useState(null)

    const API_KEY = "02d44a8c9ed72319218cb25e3fe68364"

    useEffect(() => {
        if (!city) return;

        const fetchWeather = async () => {
            try {
                const res = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
                );
                const data = await res.json();
                setWeather(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchWeather();
    }, [city]);

    return (
        <>
            <div className="bg-blue-200 shadow-2xl mx-auto mt-36 rounded-lg w-fit flex flex-col justify-center items-center p-4">
                <h1 className="text-3xl font-bold text-blue-600">⛅ Weather Report</h1>
                <p className="text-gray-700 mt-2">Enter your city to get the current weather</p>
                <input type="text"
                    placeholder="Enter your city..."
                    className="px-2 py-1 mt-4 outline-none rounded"
                    onChange={(e) => setInputCity(e.target.value)} >   
                    </input>
                <button className="bg-blue-500 hover:bg-blue-600 transition text-white mt-2 px-2 py-1 rounded-md"
                onClick={()=>setCity(inputCity)}>Get Report</button>
                {weather && weather.main && (
                <div className="mt-4">
                    <h2 className="text-xl font-bold">{weather.name}📌</h2>
                    <p className="font-semibold">🌦️ Weather : {weather.weather[0].main}</p>
                    <p className="font-semibold">🌡️ Temperature : {weather.main.temp}</p>
                    <p className="font-semibold">📝 Description : {weather.weather[0].description}</p>
                </div>
                )}
            </div>
        </>
    )
}

export default Weather;