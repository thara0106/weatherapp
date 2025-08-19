async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apikey = "9fdafbda5de3ddd1a0caf74b783fa597";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

  const resultDiv = document.getElementById("weatherResult");
  resultDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    const temp = data.main.temp;
    const weather = data.weather[0].main;
    const cityName = data.name;

    resultDiv.innerHTML = `<strong>${cityName}</strong><br>
              Temperature: ${temp}°C<br>
              Weather: ${weather}`;
  } catch (Error) {
    resultDiv.innerHTML = Error.message;
  }
}
