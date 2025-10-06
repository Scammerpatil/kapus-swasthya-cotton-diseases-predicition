import { useEffect, useState } from "react";
import Layout from "./Layout";
import axios from "axios";
import { useAuth } from "../../context/User";
import predictionDetails from "../../utils/treatment.json";
import toast from "react-hot-toast";
import { IconDownload, IconTrash, IconView360 } from "@tabler/icons-react";

export interface Prediction {
  _id: string;
  predictedDisease: string;
  confidence: number;
  filePath: string;
  createdAt: Date;
}

const HistoryComponent = () => {
  const [history, setHistory] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPrediction, setSelectedPrediction] =
    useState<Prediction | null>(null);
  const { user } = useAuth();

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/predict/history?userEmail=${
          user?.email
        }`
      );
      setHistory(response.data);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (item: Prediction) => {
    try {
      const res = axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/predict/download?item=${
          item._id
        }`,
        {
          responseType: "blob",
        }
      );
      toast.promise(res, {
        loading: "Preparing download...",
        success: (response) => {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", `prediction_${item._id}.pdf`);
          document.body.appendChild(link);
          link.click();
          link.remove();
          return "Download started";
        },
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to download report");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <>
      <h1 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ User History ⭐
      </h1>

      {loading ? (
        <div className="w-full flex items-center justify-center">
          <span className="loading loading-spinner loading-xl mx-auto"></span>
        </div>
      ) : (
        <div className="overflow-x-auto px-10">
          <table className="table table-zebra bg-base-300">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Predicted Disease</th>
                <th>Confidence</th>
                <th>Action</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {history.length > 0 ? (
                history.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={item.filePath}
                        alt={item.predictedDisease}
                        className="w-12 h-12 object-cover"
                      />
                    </td>
                    <td>{item.predictedDisease}</td>
                    <td>{item.confidence} %</td>
                    <td className="space-x-2">
                      <button
                        className="btn btn-primary"
                        onClick={() => setSelectedPrediction(item)}
                      >
                        <IconView360 size={16} />
                        Details
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => {
                          handleDownload(item);
                        }}
                      >
                        <IconDownload size={16} />
                        Download
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-error"
                        onClick={async () => {
                          const confirmDelete = window.confirm(
                            "Are you sure you want to delete this item?"
                          );
                          if (confirmDelete) {
                            await axios.delete(
                              `${
                                import.meta.env.VITE_SERVER_URL
                              }/api/predict/delete?id=${item._id}`
                            );
                            fetchHistory();
                          }
                        }}
                      >
                        <IconTrash size={16} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">
                    No history found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedPrediction && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-4xl">
            <h3 className="font-bold text-lg mb-4">
              Details for {selectedPrediction.predictedDisease}
            </h3>

            <div className="flex space-x-4 mb-4">
              <img
                src={selectedPrediction.filePath}
                alt={selectedPrediction.predictedDisease}
                className="w-40 h-40 object-cover rounded"
              />
              <div>
                <p>
                  <strong>Disease:</strong>{" "}
                  {selectedPrediction.predictedDisease}
                </p>
                <p>
                  <strong>Confidence:</strong> {selectedPrediction.confidence}%
                </p>
              </div>
            </div>

            <div className="border-t-2 border-base-300 pt-4">
              <h4 className="text-2xl font-semibold text-base-800 mb-2">
                Suggested Treatment
              </h4>

              {/* Dynamically displaying content for suggested treatment based on the predicted disease */}
              {selectedPrediction.predictedDisease === "Bacterial Blight" && (
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Bacterial Blight"].cause_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        predictionDetails["Bacterial Blight"].remedies_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        predictionDetails["Bacterial Blight"].fertilizer_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Bacterial Blight"].notes_html,
                    }}
                  />
                </div>
              )}

              {selectedPrediction.predictedDisease === "Curl Virus" && (
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Curl Virus"].cause_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Curl Virus"].remedies_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Curl Virus"].fertilizer_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Curl Virus"].notes_html,
                    }}
                  />
                </div>
              )}

              {selectedPrediction.predictedDisease === "Fussarium Wilt" && (
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Fussarium Wilt"].cause_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Fussarium Wilt"].remedies_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        predictionDetails["Fussarium Wilt"].fertilizer_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Fussarium Wilt"].notes_html,
                    }}
                  />
                </div>
              )}

              {selectedPrediction.predictedDisease === "Healthy" && (
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Healthy"].cause_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Healthy"].remedies_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Healthy"].fertilizer_html,
                    }}
                  />
                  <div
                    dangerouslySetInnerHTML={{
                      __html: predictionDetails["Healthy"].notes_html,
                    }}
                  />
                </div>
              )}
            </div>

            <div className="modal-action">
              <form method="dialog">
                <button
                  className="btn"
                  onClick={() => setSelectedPrediction(null)}
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};

export default function History() {
  return (
    <Layout>
      <HistoryComponent />
    </Layout>
  );
}
