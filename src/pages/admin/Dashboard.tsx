import {
  IconUsers,
  IconActivity,
  IconAlertTriangle,
  IconLeaf,
} from "@tabler/icons-react";
import Layout from "./Layout";
import { useAuth } from "../../context/User";
import { useEffect, useState } from "react";
import axios from "axios";

interface AdminStats {
  totalUsers: number;
  totalPredictions: number;
  healthyPlants: number;
  diseasedPlants: number;
}

interface Prediction {
  _id: string;
  userId: {
    name: string;
  };
  filePath: string;
  predictedDisease: string;
  createdAt: string;
}

const AdminDashboardComponent = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalPredictions: 0,
    healthyPlants: 0,
    diseasedPlants: 0,
  });
  const [recentPredictions, setRecentPredictions] = useState<Prediction[]>([]);

  const fetchAdminStats = async () => {
    try {
      const usersRes = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/admin/users`,
        { withCredentials: true }
      );
      const predictionsRes = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/admin/predictions`,
        { withCredentials: true }
      );

      const allPredictions: Prediction[] = predictionsRes.data;

      setStats({
        totalUsers: usersRes.data.length,
        totalPredictions: allPredictions.length,
        healthyPlants: allPredictions.filter(
          (p) => p.predictedDisease === "Healthy"
        ).length,
        diseasedPlants: allPredictions.filter(
          (p) => p.predictedDisease !== "Healthy"
        ).length,
      });

      setRecentPredictions(allPredictions.slice(0, 5));
    } catch (error) {
      console.error("Error fetching admin stats:", error);
    }
  };

  useEffect(() => {
    fetchAdminStats();
  }, []);

  return (
    <div className="xl:max-w-7xl bg-base-100 drop-shadow-xl border border-base-content/20 w-full px-6 py-8 space-y-8">
      <h1 className="text-center text-2xl sm:text-3xl font-semibold text-primary">
        👨‍🌾 Hello {user?.name}, Welcome to the Admin Dashboard
      </h1>
      <p className="text-center text-base text-base-content/60">
        Manage users, monitor predictions, and analyze crop health trends across
        the community.
      </p>

      {/* Stats Section */}
      <div className="stats shadow w-full bg-base-300">
        <div className="stat">
          <div className="p-5 text-center">
            <IconUsers className="mx-auto text-primary mb-2" size={32} />
            <h2 className="text-lg font-semibold">Total Users</h2>
            <p className="text-2xl font-bold text-primary">
              {stats.totalUsers}
            </p>
          </div>
        </div>

        <div className="stat">
          <div className="p-5 text-center">
            <IconActivity className="mx-auto text-accent mb-2" size={32} />
            <h2 className="text-lg font-semibold">Total Predictions</h2>
            <p className="text-2xl font-bold text-accent">
              {stats.totalPredictions}
            </p>
          </div>
        </div>

        <div className="stat">
          <div className="p-5 text-center">
            <IconLeaf className="mx-auto text-success mb-2" size={32} />
            <h2 className="text-lg font-semibold">Healthy Plants</h2>
            <p className="text-2xl font-bold text-success">
              {stats.healthyPlants}
            </p>
          </div>
        </div>

        <div className="stat">
          <div className="p-5 text-center">
            <IconAlertTriangle className="mx-auto text-error mb-2" size={32} />
            <h2 className="text-lg font-semibold">Diseased Plants</h2>
            <p className="text-2xl font-bold text-error">
              {stats.diseasedPlants}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        <a className="btn btn-outline btn-primary" href="/admin/users">
          👥 Manage Users
        </a>
        <a className="btn btn-outline btn-secondary" href="/admin/predictions">
          📊 View Predictions
        </a>
        <a className="btn btn-outline btn-accent" href="/admin/reports">
          📑 Reports & Analytics
        </a>
      </div>

      {/* Recent Predictions */}
      <div className="mt-8 bg-base-300 rounded-2xl p-4">
        <h2 className="text-xl font-semibold text-primary mb-4 uppercase text-center">
          Recent Predictions (All Users)
        </h2>
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full border">
            <thead>
              <tr className="bg-base-100 text-left text-base-content">
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">User</th>
                <th className="px-4 py-2">Plant Image</th>
                <th className="px-4 py-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {recentPredictions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center">
                    No predictions found.
                  </td>
                </tr>
              ) : (
                recentPredictions.map((prediction) => (
                  <tr key={prediction._id}>
                    <td className="px-4 py-2">
                      {new Date(prediction.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2">{prediction.userId.name}</td>
                    <td className="px-4 py-2">
                      <img
                        src={prediction.filePath}
                        alt="Plant"
                        className="h-12 w-12 rounded-md object-cover"
                      />
                    </td>
                    <td
                      className={`px-4 py-2 font-semibold ${
                        prediction.predictedDisease === "Healthy"
                          ? "text-success"
                          : "text-error"
                      }`}
                    >
                      {prediction.predictedDisease}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default function AdminDashboard() {
  return (
    <Layout>
      <AdminDashboardComponent />
    </Layout>
  );
}
