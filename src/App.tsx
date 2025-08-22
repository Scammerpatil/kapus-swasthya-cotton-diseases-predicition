import PrivateRoutes from "./components/common/PrivateRoutes";
import DiseasesManagement from "./pages/admin/Diseases";
import AdminDashboard from "./pages/admin/Dashboard";
import Prediction from "./pages/admin/Predictions";
import { Route, Routes } from "react-router-dom";
import AdminManageUser from "./pages/admin/User";
import Dashboard from "./pages/user/Dashboard";
import Features from "./pages/(Home)/Features";
import SignUp from "./pages/(Home)/SignUp";
import Predict from "./pages/user/Predict";
import Profile from "./pages/user/Profile";
import History from "./pages/user/History";
import Chatbot from "./pages/user/Chatbot";
import { Toaster } from "react-hot-toast";
import About from "./pages/(Home)/About";
import Login from "./pages/(Home)/Login";
import Home from "./pages/(Home)/Home";
import User from "./pages/user/User";
import FAQ from "./pages/user/FAQ";
import "./App.css";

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

        {/* Admin Routes */}
        <Route element={<PrivateRoutes />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminManageUser />} />
          <Route path="/admin/diseases" element={<DiseasesManagement />} />
          <Route path="/admin/predictions" element={<Prediction />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
