import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface User {
  id: number;
  name: string;
  email: string;
}

const Bai2 = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [clicked, setClicked] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch(() => alert("Không tải được dữ liệu!"));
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
          width: "800px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Danh sách sinh viên</h2>

        <ul>
          {users.map((u) => (
            <li key={u.id} style={{ marginBottom: "8px" }}>
              <Link
                to={`/bai2/${u.id}`}
                onClick={() => setClicked(u.id)}
                style={{
                  color: clicked === u.id ? "purple" : "blue",
                }}
              >
                {u.name}
              </Link>{" "}
              - {u.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Bai2;
