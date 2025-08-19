import { useEffect, useState } from "react";
import Layout from "./Layout";
import { type User } from "../../context/User";
import { IconPlant } from "@tabler/icons-react";

const UserComponent = () => {
  const id = new URLSearchParams(window.location.search).get("id");
  const [user, setUser] = useState<User | null>(null);

  const fetchUser = async () => {
    if (id) {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/api/helper/get-user?id=${id}`
      );
      const data = await response.json();
      setUser(data);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  return (
    <section className="relative pt-40 pb-24">
      <img
        src="https://foundationfar.org/wp-content/uploads/2022/08/crops-2-1000x371.jpg"
        alt="cover-image"
        className="w-full absolute top-0 left-0 z-0 h-60 object-cover"
      />
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-center sm:justify-start relative z-10 mb-5">
          <img
            src={user?.profileImage}
            alt="user-avatar-image"
            className="border-4 border-solid border-base-content rounded-full object-cover h-40 w-40"
          />
        </div>
        <div className="flex flex-col sm:flex-row max-sm:gap-5 items-center justify-between mb-5">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="font-manrope font-bold text-4xl text-base-content mb-1">
              {user?.name}
            </h3>
            <a
              className="font-normal text-base leading-7 text-base-content/50"
              href={`tel:${user?.phone}`}
            >
              {user?.phone}
            </a>
            <a
              className="font-normal text-base leading-7 text-base-content/50"
              href={`mailto:${user?.email}`}
            >
              {user?.email}
            </a>
          </div>
          <button className="btn btn-secondary btn-lg">
            <IconPlant size={20} className="text-secondary-content" />
            <span className="px-2 font-medium text-base leading-7 text-secondary-content transition-all duration-500 group-hover:text-secondary-content/80">
              Farmer
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default function User() {
  return (
    <Layout>
      <UserComponent />
    </Layout>
  );
}
