import {
  IconActivity,
  IconAlertTriangle,
  IconCloud,
} from "@tabler/icons-react";
import Layout from "./Layout";
import { useAuth } from "../../context/User";
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Prediction } from "./History";

const DashboardComponent = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<Prediction[]>([]);
  const [dashboardData, setDashboardData] = useState({
    totalPredictions: 0,
    healthyPlants: 0,
    diseasedPlants: 0,
    weather: "0",
  });

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/predict/history?userEmail=${
          user?.email
        }`
      );
      setHistory(response.data);
      setDashboardData({
        ...dashboardData,
        totalPredictions: response.data.length,
        healthyPlants: response.data.filter(
          (item: Prediction) => item.predictedDisease === "Healthy"
        ).length,
        diseasedPlants: response.data.filter(
          (item: Prediction) => item.predictedDisease !== "Healthy"
        ).length,
      });
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const fetchWeatherData = async () => {
    try {
      const cachedWeather = JSON.parse(sessionStorage.getItem("weather")!);
      if (cachedWeather) {
        setDashboardData((prevData: any) => ({
          ...prevData,
          weather: kelvinToCelsius(cachedWeather.main.temp),
        }));
        return;
      }

      const geoLocation = await new Promise<GeolocationCoordinates>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (position) => resolve(position.coords),
            (error) => reject(error)
          );
        }
      );

      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${
          geoLocation.latitude
        }&lon=${geoLocation.longitude}&appid=${
          import.meta.env.VITE_OPENWEATHER_API_KEY
        }`
      );

      const temperatureCelsius = kelvinToCelsius(
        weatherResponse.data.main.temp
      );
      setDashboardData((prevData: any) => ({
        ...prevData,
        weather: temperatureCelsius,
      }));

      sessionStorage.setItem("weather", JSON.stringify(weatherResponse.data));
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const kelvinToCelsius = (kelvin: number) => {
    return Math.round(kelvin - 273.15);
  };

  useEffect(() => {
    fetchHistory();
    fetchWeatherData();
  }, []);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <div className="xl:max-w-7xl bg-base-100 drop-shadow-xl border border-base-content/20 w-full rounded-md px-6 py-8 space-y-8">
        {/* Greeting Section */}
        <h1 className="text-center text-2xl sm:text-3xl font-semibold text-primary">
          👋 Hello {user?.name}, Welcome to your Dashboard
        </h1>
        <p className="text-center text-base text-base-content/60">
          Monitor your cotton crop health, view predictions, and get treatment
          guidance in one place.
        </p>

        {/* Stats Section */}
        <div className="stats shadow w-full bg-base-300">
          <div className="stat">
            <div className="p-5 text-center">
              <IconActivity className="mx-auto text-primary mb-2" size={32} />
              <h2 className="text-lg font-semibold">Total Predictions</h2>
              <p className="text-2xl font-bold text-primary">
                {history.length}
              </p>
            </div>
          </div>

          <div className="stat">
            <div className="p-5 text-center">
              <IconCloud className="mx-auto text-success mb-2" size={32} />
              <h2 className="text-lg font-semibold">Healthy Plants</h2>
              <p className="text-2xl font-bold text-success">
                {dashboardData.healthyPlants}
              </p>
            </div>
          </div>

          <div className="stat">
            <div className="p-5 text-center">
              <IconAlertTriangle
                className="mx-auto text-error mb-2"
                size={32}
              />
              <h2 className="text-lg font-semibold">Diseased Plants</h2>
              <p className="text-2xl font-bold text-error">
                {dashboardData.diseasedPlants}
              </p>
            </div>
          </div>

          <div className="stat">
            <div className="p-5 text-center">
              <IconCloud className="mx-auto text-primary mb-2" size={32} />
              <h2 className="text-lg font-semibold">Weather (Today)</h2>
              <p className="text-2xl font-bold text-primary">
                🌤️ {dashboardData.weather.toString()}°C
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <a className="btn btn-outline btn-primary" href="/user/predict">
            📷 Upload Image
          </a>
          <a className="btn btn-outline btn-secondary" href="/user/faq">
            📖 Treatment Guide
          </a>
          <a className="btn btn-outline btn-accent" href="/user/chatbot">
            🤖 Chatbot Help
          </a>
        </div>

        {/* Recent Predictions */}
        <div className="mt-8 bg-base-300 rounded-2xl p-4">
          <h2 className="text-xl font-semibold text-primary mb-4 uppercase text-center">
            Recent Predictions
          </h2>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full border">
              <thead>
                <tr className="bg-base-100 text-left text-base-content">
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Plant Image</th>
                  <th className="px-4 py-2">Result</th>
                  <th className="px-4 py-2">Treatment</th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      No recent predictions found.
                    </td>
                  </tr>
                ) : (
                  history.map((prediction) => (
                    <tr key={prediction._id}>
                      <td className="px-4 py-2">
                        {new Date(prediction.createdAt).toLocaleDateString()}
                      </td>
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
                      <td className="px-4 py-2">
                        <a href="/user/history">View</a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default function Dashboard() {
  return (
    <Layout>
      <DashboardComponent />
    </Layout>
  );
}
