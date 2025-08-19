import { Route, Routes } from "react-router-dom";
import Home from "./pages/(Home)/Home";
import Login from "./pages/(Home)/Login";
import SignUp from "./pages/(Home)/SignUp";
import Dashboard from "./pages/user/Dashboard";
import { Toaster } from "react-hot-toast";
import "./App.css";
import PrivateRoutes from "./components/common/PrivateRoutes";
import Predict from "./pages/user/Predict";
import About from "./pages/(Home)/About";
import Features from "./pages/(Home)/Features";
import Profile from "./pages/user/Profile";
import History from "./pages/user/History";
import Chatbot from "./pages/user/Chatbot";
import FAQ from "./pages/user/FAQ";
import User from "./pages/user/User";

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoutes />}>
          <Route path="/user/dashboard" element={<Dashboard />} />
          <Route path="/user/predict" element={<Predict />} />
          <Route path="/user/history" element={<History />} />
          <Route path="/user/chatbot" element={<Chatbot />} />
          <Route path="/user/profile" element={<Profile />} />
          <Route path="/user/faq" element={<FAQ />} />
          <Route path="/user/user" element={<User />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
