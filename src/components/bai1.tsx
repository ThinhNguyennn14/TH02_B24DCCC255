import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  temp: string;
  desc: string;
}

const Bai1 = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const addWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const addCity = encodeURIComponent(
        city.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim()
      );

      const res = await axios.get(`https://wttr.in/${addCity}?format=j1`);
      const data = res.data.current_condition[0];

      setWeather({
        temp: data.temp_C,
        desc: data.weatherDesc[0].value,
      });
    } catch {
      setError("Không tìm thấy thành phố!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f2f2f2",
        minHeight: "100vh",
        paddingTop: "60px",
      }}
    >
      <div
        style={{
          width: "1000px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <div
          style={{
            background: "#fafafa",
            borderRadius: "8px",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
            padding: "30px",
          }}
        >
          <h2>Thời tiết</h2>

          <div style={{ marginTop: "15px" }}>
            <input
              type="text"
              placeholder="Nhập tên thành phố..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                padding: "8px",
                width: "200px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
            <button
              onClick={addWeather}
              style={{
                marginLeft: "8px",
                padding: "8px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Xem
            </button>
          </div>

          {loading && <p style={{ marginTop: "20px" }}>Đang tải...</p>}
          {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

          {weather && !loading && (
            <div style={{ marginTop: "20px" }}>
              <h3>Nhiệt độ: {weather.temp}°C</h3>
              <p>{weather.desc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bai1;
