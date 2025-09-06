import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [maSinhVien, setMaSinhVien] = useState("");
  const [fullName, setFullName] = useState("");

  const navigate = useNavigate();

  const fetchAPI = async () => {
    const res = await axios.get("http://localhost:3002/account");
    console.log(res.data);
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  const handleAddMember = async () => {
    if (!maSinhVien || !fullName || !email || !password || !confirmPassword) {
      return alert("Bạn đã nhập thiếu thông tin");
    } else {
      const res = await axios.post("http://localhost:3002/account", {
        maSinhVien: maSinhVien,
        name: fullName,
        email: email,
        password: password,
        confirmpassword: confirmPassword,
      });
      return alert("Bạn đã đăng ký thành công");
      fetchAPI();
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <form style={styles.box}>
        <h2 style={styles.title}>Đăng ký</h2>

        <label style={styles.label}>Mã sinh viên</label>
        <input
          type="text"
          placeholder="Nhập mã sinh viên "
          onChange={(e) => setMaSinhVien(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Họ và tên</label>
        <input
          type="text"
          placeholder="Nhập họ và tên "
          onChange={(e) => setFullName(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Email</label>
        <input
          type="text"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Mật khẩu</label>
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Nhập lại mật khẩu</label>
        <input
          type="password"
          placeholder="Nhập lại mật khẩu"
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button} onClick={handleAddMember}>
          Đăng ký
        </button>

        <h5 style={styles.text} onClick={handleLogin}>
          Đăng nhập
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
    marginTop: "10px",
    fontWeight: "lighter",
    cursor: "pointer",
  },
};

export default SignUpPage;
