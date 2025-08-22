import { IconLogout, IconMenu2, IconPlant } from "@tabler/icons-react";
import ThemeToggler from "../../components/common/ThemeToggler";
import { ADMIN_SIDENAV_ITEMS } from "../../utils/AdminSider";
import { useAuth } from "../../context/User";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, setUser } = useAuth();
  const logout = () => {
    const loggingOut = axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/auth/logout`,
      { withCredentials: true }
    );
    toast.promise(loggingOut, {
      loading: "Logging out...",
      success: () => {
        localStorage.removeItem("token");
        setUser(null);
        window.location.href = "/";
        return "Logged out successfully";
      },
      error: (err: any) => {
        console.error(err);
        return err.response?.data?.message || "Logout failed";
      },
    });
  };

  return (
    <div className="drawer max-h-screen lg:drawer-open">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar px-10 py-4 bg-base-300">
          <div className="flex-none lg:hidden">
            <label
              htmlFor="my-drawer-3"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <IconMenu2 className="h-6 w-6" />
            </label>
          </div>
          <Link
            to="/user/dashboard"
            className="space-x-3 flex-1 items-center lg:hidden"
          >
            <div className="flex flex-row items-center gap-1">
              <IconPlant size={50} className="text-primary" />
              <div className="flex items-center gap-[2px]">
                <span className="text-primary font-extrabold text-xl">
                  {import.meta.env.VITE_PROJECT_NAME_PART_1}
                </span>
                <span className="text-accent font-semibold text-xl">
                  {import.meta.env.VITE_PROJECT_NAME_PART_2}
                </span>
              </div>
            </div>
          </Link>
          <div className="m-auto w-full navbar-end space-x-2">
            <ThemeToggler size="btn-lg" />
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="m-1">
                <img
                  src={user?.profileImage || "default-avatar.png"}
                  alt="User Avatar"
                  className="w-12 h-12 rounded-full object-cover cursor-pointer"
                />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm space-y-2 text-base-content"
              >
                <img
                  src={user?.profileImage || "default-avatar.png"}
                  alt="User Avatar"
                  className="w-16 h-16 rounded-full object-cover mx-auto"
                />
                <hr />
                <button
                  onClick={() => {
                    logout();
                  }}
                  className="flex items-center gap-2 btn btn-error"
                >
                  <IconLogout className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-h-[calc(100vh-88px)] overflow-y-auto">
          {children}
        </div>
      </div>
      <div className="drawer-side bg-base-200">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <Link
          to="/"
          className="flex h-[88px] w-full flex-row items-center justify-center space-x-3 border-b border-base-content md:justify-start md:px-6"
        >
          <div className="flex flex-row items-center gap-1 mx-auto">
            <IconPlant className="text-primary h-7 w-7" />
            <div className="flex items-center gap-[2px]">
              <span className="text-primary font-extrabold text-2xl">
                {import.meta.env.VITE_PROJECT_NAME_PART_1}
              </span>
              <span className="text-accent font-semibold text-2xl">
                {import.meta.env.VITE_PROJECT_NAME_PART_2}
              </span>
            </div>
          </div>
        </Link>
        <ul className="menu bg-base-200 max-h-screen w-80 px-10 mt-10 space-y-5">
          {ADMIN_SIDENAV_ITEMS.map((item) => (
            <li key={item.path} className="text-xl">
              <Link
                to={item.path}
                className="flex items-center gap-3 text-base-content hover:bg-primary hover:text-primary-content text-start py-2 rounded-md transition-colors duration-200"
              >
                {item.icon}
                <span>{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
