import StudentList from "./StudentList";
import { Route, Routes } from "react-router-dom";
import InfoPage from "./info";
import SignUpPage from "../containers/signup";
import LoginPage from "../containers/login";

function Body() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/studentlist" element={<StudentList />} />
      </Routes>
    </main>
  );
}

export default Body;
