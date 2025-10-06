import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
  summary: string;
  published_at: string;
  news_site: string;
}

const Bai3 = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch(() => alert("Không tải được dữ liệu tin tức!"));
  }, []);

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
          width: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Tin tức</h2>

        {articles.map((a) => (
          <div
            key={a.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              marginBottom: "25px",
              borderBottom: "1px solid #ddd",
              paddingBottom: "20px",
            }}
          >
            <img
              src={a.image_url}
              alt={a.title}
              style={{
                width: "230px",
                height: "auto",
                borderRadius: "6px",
                marginRight: "20px",
              }}
            />
            <div>
              <h3 style={{ marginTop: 0 }}>{a.title}</h3>
              <p style={{ color: "#444" }}>
                {a.summary.length > 200
                  ? a.summary.substring(0, 200) + "..."
                  : a.summary}
              </p>
              <a href={a.url} target="_blank" rel="noreferrer">
                Đọc thêm tại {a.news_site}
              </a>
              <p style={{ fontSize: "14px", color: "#555", marginTop: "5px" }}>
                Ngày đăng: {new Date(a.published_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bai3;
