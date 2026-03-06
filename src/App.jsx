import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Auth from "./pages/Auth";
import AddBiodata from "./pages/AddBiodata";
import "./index.css"
import AdminDashboard from "./pages/AdminDashboard";
import MyBiodata from "./pages/Mybiodata";


function App() {

  return (

    <Routes>

      <Route path="/" element={<Home/>} />

      <Route path="/login" element={<Auth/>} />

      <Route path="/register" element={<Auth register/>} />

      <Route path="/add-biodata" element={<AddBiodata/>} />

      <Route path="/my-biodata" element={<MyBiodata />} />

      <Route path="/admin" element={<AdminDashboard/>} />

    </Routes>

  );

}

export default App;