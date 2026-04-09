import React, { useState } from "react";
import cloud from "../images/Clouds.png";
import rain from "../images/Rain.png";
import clear from "../images/Clear.png";
import mist from "../images/mist.png";
import err from "../images/error.png";

const Myapp = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState();
  const [error, setError] = useState();

  const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";
  const API =
    "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const myFun = async () => {
    try {
      const get = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
      );
      const jsonData = await get.json();
      setData(jsonData);

      if (search === "") {
        setError("Please Enter Name");
      } else if (jsonData.cod == "404") {
        setError("Please Enter Valid Name!");
      } else {
        setError("");
      }
      setSearch("");
    } catch (error) {
      setError("Failed to fetch weather data");
    }
  };

  // Function to handle Enter key press
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      myFun();
    }
  };

  // Main container style
  const containerStyle = {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  // Input container style
  const inputContainerStyle = {
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
    position: "relative",
  };

  // Input field style
  const inputStyle = {
    width: "70%",
    padding: "15px 20px",
    border: "none",
    borderRadius: "30px",
    fontSize: "16px",
    outline: "none",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
  };

  // Button style
  const buttonStyle = {
    position: "absolute",
    right: "16%",
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#4a6baf",
    fontSize: "18px",
    transition: "all 0.3s ease",
  };

  // Weather info container style
  const weatherContainerStyle = {
    background: "rgba(255, 255, 255, 0.7)",
    borderRadius: "15px",
    padding: "20px",
    marginTop: "20px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.05)",
  };

  // City name style
  const cityNameStyle = {
    margin: "0",
    color: "#2c3e50",
    fontSize: "28px",
    fontWeight: "600",
  };

  // Temperature style
  const tempStyle = {
    fontSize: "48px",
    fontWeight: "700",
    margin: "15px 0",
    color: "#2c3e50",
    background: "linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  // Weather description style
  const descStyle = {
    fontSize: "18px",
    color: "#7f8c8d",
    textTransform: "capitalize",
    margin: "10px 0",
  };

  // Weather icon style
  const iconStyle = {
    width: "100px",
    height: "100px",
    margin: "10px auto",
    display: "block",
  };

  // Error message style
  const errorStyle = {
    color: "#e74c3c",
    fontSize: "16px",
    margin: "10px 0",
  };

  // Error image style
  const errorImageStyle = {
    width: "150px",
    margin: "20px auto",
    display: "block",
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ color: "#2c3e50", marginBottom: "30px" }}>
        Weather Forecast
      </h1>

      <div style={inputContainerStyle}>
        <input
          style={inputStyle}
          placeholder="Enter city, Country"
          value={search}
          onChange={handleInput}
          onKeyPress={handleKeyPress}
        />
        <button
          style={buttonStyle}
          onClick={myFun}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#2c3e50")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#4a6baf")}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>

      <div>
        {error ? (
          <div style={{ textAlign: "center" }}>
            <p style={errorStyle}>{error}</p>
            <img src={err} style={errorImageStyle} alt="Error" />
          </div>
        ) : null}

        {data && data.weather ? (
          <div style={weatherContainerStyle}>
            <h2 style={cityNameStyle}>{data.name}</h2>
            <img
              style={iconStyle}
              src={
                data.weather[0].main === "Clouds"
                  ? cloud
                  : data.weather[0].main === "Rain"
                  ? rain
                  : data.weather[0].main === "Clear"
                  ? clear
                  : data.weather[0].main === "Mist"
                  ? mist
                  : data.weather[0].main === "Haze"
                  ? cloud
                  : ""
              }
              alt="Weather icon"
            />
            <h2 style={tempStyle}>{Math.trunc(data.main.temp)}°C</h2>
            <p style={descStyle}>{data.weather[0].description}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Myapp;
