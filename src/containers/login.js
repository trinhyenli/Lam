import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // câu lệnh chuyển hướng tới các trang #

  //có await thì trước đó phải có async

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //API endpoint (url), phương thức get
      const res = await axios.get("http://localhost:3002/account"); //chờ dòng này chạy xong thì mới thực hiện các dòng dưới. (API endpoint)
      console.log("res", res.data); //gọi ra để biết vừa lấy những gì

      const newlocal = res.data.find(
        (acc) => acc.email === email && acc.password === password
      );
      //email: username ng dung nhập
      //password: password ng dung nhap
      //find: tìm trong mảng có account nào thỏa mãn ko, nếu thỏa mãn thì in ra new local

      console.log(newlocal);
      const account = newlocal;

      if (account) {
        alert("Đăng nhập thành công!");
        navigate("/studentlist");
      } else {
        alert("Sai tài khoản hoặc mật khẩu!");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối server!");
    }
  };
  //nếu trong try bị lỗi sẽ nhảy xuống catch (để ko bị lỗi cả trang web)

  const handleSignup = () => {
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <form style={styles.box} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Đăng nhập</h2>

        <label style={styles.label}>Email</label>
        <input
          type="text"
          placeholder="Nhập tên đăng nhập..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Mật khẩu</label>
        <input
          type="password"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Đăng nhập
        </button>

        <h5 style={styles.text} onClick={handleSignup}>
          Bạn chưa có tài khoản? Đăng ký
        </h5>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(120deg, #0d6efd, #6c63ff)",
    margin: 0,
    fontFamily: "Arial, sans-serif",
  },
  box: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "300px",
    display: "flex",
    flexDirection: "column",
  },
  title: { textAlign: "center", marginBottom: "20px", color: "#333" },
  label: { fontSize: "14px", marginBottom: "5px", color: "#555" },
  input: {
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    padding: "10px",
    background: "#0d6efd",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  text: {
    textAlign: "center",
    fontWeight: "lighter",
    fontFamily: "Arial, sans-serif",
    cursor: "pointer",
  },
};

export default LoginPage;
