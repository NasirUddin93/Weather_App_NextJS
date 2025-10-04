// app/page.js
async function getWeather(city) {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`,
    { cache: "no-store" } // disables caching (always fetch fresh data)
  );
  return res.json();
}

export default async function Home() {
  // ✅ City list
  const cities = [
    "Dhaka",
    "Sylhet",
    "Chittagong", // use OpenWeather spelling
    "Khulna",
    "Rajshahi",
    "Barisal",
    "Rangpur",
    "Mymensingh",
  ];

  // ✅ Fetch all weather data in parallel
  const weatherData = await Promise.all(cities.map((city) => getWeather(city)));

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {weatherData.map((data, index) => (
        <div
          key={index}
          className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md"
        >
          <h1 className="text-2xl font-bold mb-4">
            Weather in {data.name}
          </h1>
          <p className="text-lg">🌡️ Temp: {data.main.temp} °C</p>
          <p className="text-lg">
            ☁️ Condition: {data.weather[0].description}
          </p>
          <p className="text-lg">💧 Humidity: {data.main.humidity}%</p>
          <p className="text-lg">🌬️ Wind: {data.wind.speed} m/s</p>
        </div>
      ))}
    </div>
  );
}
