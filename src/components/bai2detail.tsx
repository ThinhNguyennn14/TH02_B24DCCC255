import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

interface User {
  name: string;
  email: string;
  phone: string;
  website: string;
}

const Bai2Detail = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setUser(res.data);
      } catch {
        setError("Không thể tải chi tiết sinh viên!");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  return (
    <div
      style={{
        backgroundColor: "#f2f2f2",
        minHeight: "100vh",
        paddingTop: "60px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "700px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "30px",
          textAlign: "left",
        }}
        >

        {error && <p style={{ color: "red" }}>{error}</p>}

        {user && !loading && (
          <>
            <h2>Chi tiết sinh viên</h2>
            <p><b>Tên:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Điện thoại:</b> {user.phone}</p>
            <p><b>Website:</b> {user.website}</p>

            <Link to="/bai2" style={{ color: "purple" }}>
              ⬅ Quay lại danh sách
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Bai2Detail;
