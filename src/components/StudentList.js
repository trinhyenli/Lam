import React, { useState, useEffect, use } from "react";
import axios from "axios";
import { Collapse } from "bootstrap";

function StudentList() {
  const API_URL = "http://localhost:3002/students"; //nên viết hoa
  //code HTML -> code logic

  const [students, setStudents] = useState([]); //mảng - để lấy dữ liệu sinh viên vào

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [maSinhVien, setMaSinhVien] = useState("");

  //useEffect để gọi API
  const fetchAPI = async () => {
    const res = await axios.get(API_URL);
    console.log(res.data);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchAPI();
  }, []);
  // []: arrow function sẽ được gọi duy nhất 1 lần
  //arrow function: () => {}
  // useEffect chạy cuối cùng sau khi render toàn bộ trang web
  //gọi biến -> chạy đến return để render giao diện -> thực hiện các useEffect

  const handleAddMember = async () => {
    if (!fullName || !email) return alert("Bạn đã nhập thiếu thông tin"); //nhập thiếu thông tin
    //lỗi: ko có async await để gọi API
    const res = await axios.post(API_URL, {
      msv: maSinhVien,
      name: fullName,
      email: email,
    });
    fetchAPI();
    // return alert("Bạn đã thêm sinh viên thành công");
  };

  const handleDeleteMember = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`);
    fetchAPI();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Danh sách sinh viên của Fit-up</h1>

      {/* Tạo form */}
      <div>
        <div style={{ display: "flex", gap: "5px" }}>
          <input
            style={styles.input}
            type="text"
            placeholder="Hãy nhập mã sinh viên"
            onChange={(e) => setMaSinhVien(e.target.value)}
          />

          <input
            style={styles.input}
            type="text"
            placeholder="Hãy nhập tên sinh viên"
            onChange={(e) => setFullName(e.target.value)}
          />
          <input
            style={styles.input}
            type="email"
            placeholder="Hãy nhập email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button style={styles.button} onClick={handleAddMember}>
            Thêm sinh viên
          </button>
        </div>

        <table style={styles.table}>
          <thead style={styles.header}>
            <th style={styles.headerCell}>Số thứ tự</th>
            <th style={styles.headerCell}>Mã sinh viên</th>
            <th style={styles.headerCell}>Tên sinh viên</th>
            <th style={styles.headerCell}>Email</th>
            <th style={styles.headerCell}>Action</th>
          </thead>

          <tbody style={styles.body}>
            {students.map((student, index) => (
              <tr
                key={student.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "white" : "#f9f9f9",
                }}
              >
                <td style={styles.cell}>{index + 1}</td>
                <td style={styles.cell}>{student.msv}</td>
                <td style={styles.cell}>{student.name}</td>
                <td style={styles.cell}>{student.email}</td>
                <td style={styles.cell}>
                  <button
                    onClick={() => handleDeleteMember(student.id)}
                    style={styles.button}
                  >
                    Xóa
                  </button>
                  <button style={styles.button}>Sửa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  table: {
    width: "100%",
    margin: "20px 0 0 0",
    borderCollapse: "collapse",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "4px 4px 10px #00000020",
  },

  header: {
    color: "white",
    textAlign: "left",
  },

  headerCell: {
    padding: "5px",
    backgroundColor: "#4084f0ff",
  },

  body: {
    borderBottom: "1px solid #00000018",
  },
  cell: {
    padding: "10px",
    borderBottom: "1px solid #00000018",
  },

  button: {
    backgroundColor: "#4084f0ff",
    color: "white",
    marginRight: "10px",
    border: "none",
    padding: "5px",
    borderRadius: "5px",
  },

  input: {
    borderRadius: "5px",
    boxShadow: "1px 1px 5px #00000020",
    padding: "5px",
  },
};

export default StudentList;
//704
//status: 2xx, 4xx, 5xx
