import Layout from "./Layout";
import { type User } from "../../context/User";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const ManageUserComponent = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const usersRes = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/admin/users`,
        { withCredentials: true }
      );

      setUsers(usersRes.data);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleBlockUser = async (userId: string, isBlocked: boolean) => {
    if (!userId) {
      return toast.error("User ID is required");
    }
    try {
      const blockRes = axios.get(
        `${
          import.meta.env.VITE_SERVER_URL
        }/api/admin/block?id=${userId}&isBlocked=${isBlocked}`,
        { withCredentials: true }
      );
      toast.promise(blockRes, {
        loading: "Blocking user...",
        success: "User blocked successfully!",
        error: "Error blocking user",
      });
      fetchUsers();
    } catch (error) {
      return toast.error("Error blocking user");
    }
  };
  return (
    <>
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Manage Users ⭐
      </h1>

      {/* Recent Predictions */}
      <div className="overflow-x-auto mt-8 px-10 rounded-2xl">
        <table className="table table-zebra w-full border bg-base-300 rounded-2xl">
          <thead>
            <tr className="bg-base-100 text-left text-base-content">
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">User</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Phone</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user: User, index) => (
                <tr key={user._id}>
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={user.profileImage}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.phone}</td>
                  <td className="px-4 py-2">
                    {user.isBlocked ? (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleBlockUser(user._id, false)}
                      >
                        Unblock
                      </button>
                    ) : (
                      <button
                        className="btn btn-sm btn-error"
                        onClick={() => handleBlockUser(user._id, true)}
                      >
                        Block
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default function AdminManageUser() {
  return (
    <Layout>
      <ManageUserComponent />
    </Layout>
  );
}
