import React from "react";
import Navbar from "./components/Navbar.jsx";
import Chat from "./components/Chat.jsx";
import { Route, Routes } from "react-router-dom";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";

const App = () => {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <Navbar />
      <Routes>
        <Route element={<Chat />} path="/" />
        <Route element={<Login />} path="/login" />
        <Route element={<Signup />} path="/signup" />
        <Route element={<VerifyEmail />} path="/verify-email" />
        <Route element={<Contact />} path="/contact" />
        <Route element={<About />} path="/about" />
      </Routes>
    </div>
  );
};

export default App;
 