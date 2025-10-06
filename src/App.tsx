import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Trangchu from "./components/trangchu";
import Bai1 from "./components/bai1";
import Bai2 from "./components/bai2";
import Bai2Detail from "./components/bai2detail";
import Bai3 from "./components/bai3"; 
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <nav style={{ backgroundColor: "#0066CC", padding: "10px 10px 10px 30px" }}>
          <Link to="/" style={{ color: "white", marginRight: "20px" }}>Trang chủ</Link>
          <Link to="/bai1" style={{ color: "white", marginRight: "20px" }}>Bài 1</Link>
          <Link to="/bai2" style={{ color: "white", marginRight: "20px" }}>Bài 2</Link>
          <Link to="/bai3" style={{ color: "white" }}>Bài 3</Link>
        </nav>

        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Trangchu/>} />
            <Route path="/bai1" element={<Bai1 />} />
            <Route path="/bai2" element={<Bai2 />} />
            <Route path="/bai2/:id" element={<Bai2Detail />} />
            <Route path="/bai3" element={<Bai3 />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
