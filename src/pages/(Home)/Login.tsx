"use client";
import axios, { type AxiosResponse } from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Header from "../../components/common/Header";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      toast.error("Please fill all the fields");
      return;
    }
    const response = axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/auth/login`,
      { formData },
      { withCredentials: true }
    );
    toast.promise(response, {
      loading: "Signing in...",
      success: (data: AxiosResponse) => {
        if (data.data.user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
        return data.data.message;
      },
      error: (err: any) => {
        console.log(err);
        return err.response.data.message;
      },
    });
  };
  return (
    <>
      <Header />
      <div className="flex justify-center items-center w-full bg-base-200 px-5 py-5 min-h-[calc(100vh-5.7rem)]">
        <div className="xl:max-w-7xl bg-base-100 drop-shadow-xl border border-base-content/20 w-full rounded-md flex justify-between items-stretch px-5 xl:px-5 py-5">
          <div className="sm:w-[60%] lg:w-[50%] bg-cover bg-center items-center justify-center hidden md:flex ">
            <img src="login.png" alt="login" className="h-[500px]" />
          </div>
          <div className="m-auto w-full lg:w-1/2 md:p-10 py-5 md:py-0">
            <h1 className="text-center text-2xl sm:text-3xl font-semibold text-primary">
              Login to your account
            </h1>
            <div className="w-full mt-5 sm:mt-8">
              <div className="mx-auto w-full sm:max-w-md md:max-w-lg flex flex-col gap-5">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="input input-bordered input-primary w-full text-base-content placeholder:text-base-content/70"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                  }}
                />

                <div className="relative">
                  <input
                    type={visible ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    className="input input-primary w-full text-base-content placeholder:text-base-content/70"
                    placeholder="Enter Password"
                    required
                  />
                  <span
                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-base-content"
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-4 justify-center items-center">
                  <button
                    className="btn btn-outline btn-primary btn-block max-w-[200px]"
                    onClick={handleSubmit}
                  >
                    Login
                  </button>
                </div>
                <p className="text-center mt-3 text-base text-base-content">
                  Don't have an account ?{" "}
                  <span
                    className="text-primary cursor-pointer"
                    onClick={() => navigate("/signup")}
                  >
                    Sign-Up
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
