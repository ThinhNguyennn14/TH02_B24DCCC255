import React from "react";

const TrangChu = () => {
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
          width: "1100px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "30px",
          lineHeight: "1.6",
        }}
      >
        <h2>Bài thực hành 02:</h2>

        <p>
          - Mục tiêu: Áp dụng các kiến thức liên quan đến React trong lập
          trình web: Props, State, Lifecycle, Axios, Typescript, React-Router
        </p>

        <p>
          - Thời gian làm bài: từ 08h15 đến 11h45, sinh viên tạo repo
          trên Github, đặt tên là TH02_Mã sinh viên, ví dụ:{" "}
          TH02_B24DCCC014
        </p>

        <p>
          - Sinh viên push code lên github và add thầy vào repo (tài
          khoản github: thanhpq@ptit.edu.vn)
        </p>

        <p>
          <b>Bài 1: Ứng dụng thời tiết</b>
          <br />
          - Sinh viên sử dụng axios để lấy dữ liệu qua địa chỉ{" "}
          <code>https://wttr.in/tenThanhPho?format=j1</code>, trong đó{" "}
          tenThanhPho là tên thành phố do người dùng nhập vào
        </p>

        <p>
          <b>Bài 2: Ứng dụng danh sách sinh viên</b>
          <br />
          - Sinh viên sử dụng axios để lấy dữ liệu danh sách sinh viên qua địa
          chỉ <code>https://jsonplaceholder.typicode.com/users</code>
        </p>

        <p>
          <b>Bài 3: Ứng dụng xem tin tức</b>
          <br />
          - Sinh viên sử dụng axios để lấy dữ liệu tin tức qua địa chỉ{" "}
          <code>https://api.spaceflightnewsapi.net/v4/articles?limit=10</code>
        </p>

        <p>
          <b>Yêu cầu:</b> Toàn bộ bài sử dụng <b>Typescript</b>, bắt buộc sử
          dụng các thư viện: <b>axios, react-router-dom</b>. Cả 3 bài trong cùng
          1 project, mỗi bài là 1 component riêng biệt.
        </p>
      </div>
    </div>
  );
};

export default TrangChu;
