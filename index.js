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
    //   divRef.innerHTML = `Weather is ${data.current.temp_c}°C`;
      console.log(data.current.temp_c);
    //   divRef.innerHTML = `
    //   <div>
    //    <h1>Tempearature: ${data.current.temp_c}</h1>
    //   <h3> Feels like: ${data.current.feelslike_c}</h3>
    //    <p>Wind Speed: ${data.current.wind_kph}</p>
    //    </div> `
    divRef.innerHTML = `
<div>
    <h1>Tempearature: ${data.current.temp_c}°C</h1>
    <h3>Feels like: ${data.current.feelslike_c}°C</h3>
    <p>Wind Speed: ${data.current.wind_kph} kph</p>
    
    <p>Humidity: ${data.current.humidity}%</p>
    <p>UV Index: ${data.current.uv}</p>
    <p>Precipitation: ${data.current.precip_mm} mm</p>
</div>
`;
    })
    .catch((err) => {
      console.log(err);
    });
}
