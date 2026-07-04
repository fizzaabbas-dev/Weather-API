function getWeather() {
  // const weatherPromise=fetch("https://p2pclouds.up.railway.app/v1/learn/weather?city=lahore")
  const cityNameRef = document.querySelector("#cityName");
  const cityNameValue = cityNameRef.value;
  const weatherPromise = fetch(
    `https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityNameValue}`,
  );

  weatherPromise
    .then((data) => {
      return data.json();
    })
    .then((data) => {
      const divRef = document.querySelector("#weather");
      console.log(data);
      // divRef.innerHTML = `Weather is ${data.current.temp_c}°C`;
      console.log(data.current.temp_c);

      divRef.innerHTML = `
<div>
    <h1>Temperature: ${data.current.temp_c}°C</h1>
    <h3>Feels Like: ${data.current.feelslike_c}°C</h3>
    <h3>Heat Index: ${data.current.heatindex_c}°C</h3>
    <p>Humidity: ${data.current.humidity}%</p>
    <p>Dew Point: ${data.current.dewpoint_c}°C</p>
    <p>Wind Speed: ${data.current.wind_kph} kph</p>
    <p>Barometric Pressure: ${data.current.pressure_mb} mb</p>
    <p>UV Index: ${data.current.uv}</p>
    <p>Precipitation: ${data.current.precip_mm} mm</p>
</div>
`;
    })
    .catch((err) => {
      console.log(err);
    });
}
