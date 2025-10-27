import { useEffect, useState } from "react";
import clear from "./Assets/clear.png";
import clouds from "./Assets/clouds.png";
import drizzle from "./Assets/drizzle.png";
import humidity from "./Assets/humidity.png";
import rain from "./Assets/rain.png";
import search from "./Assets/search.png";
import snow from "./Assets/snow.png";
import wind from "./Assets/wind.png";

export function WeatherApp() {
  const API = "eed32a2a163f15719dceea7511d06681";
  const [data, setData] = useState({});
  const [city, setCity] = useState("");
  const [show, setShow] = useState(true);
  const [showDiv, setShowDiv] = useState(false);
  console.log(showDiv);

  const weatherImages = {
    clear: clear,
    clouds: clouds,
    drizzle: drizzle,
    rain: rain,
    snow: snow,
    mist: humidity, // sometimes “Mist” or “Haze” appears
    haze: humidity,
    thunderstorm: rain,
  };

  //  current Date

  const date = new Date();
  const currentDate = date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
  const currentTime = date.toLocaleTimeString();
  const weatherMain = data?.weather?.[0]?.main?.toLowerCase();
  const weatherIcon = weatherImages[weatherMain];
  const icon = " https://openweathermap.org/img/wn/";
  async function searchHandler(e) {
    try {
      const urlLInk = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`
      );
      const data = await urlLInk.json();
      console.log(data);
      setData(data);
      setCity("");
      setShowDiv(true);
    } catch (e) {
      prompt("Enter a valid country name.");
    }

    // .then((result) => {
    //   return result.json();
    // })
    // .then((result) => {
    //   console.log(result);

    // })
    // .catch((error) => );
  }

  return (
    <div className="container-fluid">
      <div
        className="container text-center p-4 bg-primary bg-gradient"
        style={{ backgroundColor: "blue" }}
      >
        <div className="input-group mb-3">
          <input
            onChange={(e) => setCity(e.target.value)}
            value={city}
            type="text"
            className="form-control"
            placeholder="Enter your city"
            aria-label="city"
            aria-describedby="button-addon2"
          />
          <button
            className="btn btn btn-outline-warning btn-lg text-white"
            type="button"
            id="button-addon2"
            onClick={searchHandler}
          >
            Search
          </button>
        </div>

        {showDiv && (
          <div>
            <div> {currentDate}</div>
            <div>{currentTime}</div>

            <div>{"Location: " + data?.name + " , " + data?.sys?.country}</div>
            {data?.weather?.map((element, index) => (
              <div key={index}>
                <p>Weather condition: {element.main}</p>
                <img
                  src={`${icon}${element.icon}@2x.png`}
                  alt={element.description}
                  style={{ width: "40px", display: "inline" }}
                />
                <p style={{ display: "inline", marginLeft: "5px" }}>
                  {element.main}
                </p>
              </div>
            ))}

            <div>
              <p>
                {"Temperature: " +
                  data?.main?.temp +
                  " | feels_like: " +
                  data?.main?.feels_like}
              </p>

              <p>{"💧 Humidity: " + data?.main?.humidity}</p>
              <p>{"🌬️ Wind: " + 12 + "km/h"}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
