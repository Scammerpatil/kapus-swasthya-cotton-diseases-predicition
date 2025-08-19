import { IconCloudUpload } from "@tabler/icons-react";
import Layout from "./Layout";
import { useState } from "react";
import toast from "react-hot-toast";
import axios, { type AxiosResponse } from "axios";
import { useAuth } from "../../context/User";
import predictionDetails from "../../utils/treatment.json";

const PredictComponent = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState({
    predictedDisease: null,
    confidence: null,
  });
  const predictDisease = async () => {
    const formData = new FormData();
    if (!file) {
      toast.error("Please select a file to upload.");
      return;
    }
    formData.append("file", file);
    const fileName = `${user?.name?.split(" ").join("_")}-${Date.now()}-${
      file.name
    }`;
    const folderName = `${user?.name?.split(" ").join("_")}`;
    const response = axios.post(
      `${
        import.meta.env.VITE_SERVER_URL
      }/api/predict/predict?name=${fileName}&folderName=${folderName}&userEmail=${
        user?.email
      }`,
      formData
    );
    toast.promise(response, {
      loading: "Predicting...",
      success: (data: AxiosResponse) => {
        console.log(data);
        setPrediction({
          predictedDisease: data.data.predictedDisease,
          confidence: data.data.confidence,
        });
        return "Prediction successful!";
      },
      error: "Prediction failed.",
    });
  };
  return (
    <>
      <h1 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Predict The Disease ⭐
      </h1>
      <div className="lg:w-1/2 w-full py-9 bg-base-300/60 rounded-2xl border border-base-content gap-3 grid border-dashed mx-auto">
        <div className="grid gap-1">
          <IconCloudUpload size={32} className="mx-auto" />
          <h2 className="text-center text-base-content text-xs leading-4">
            PNG, JPG, smaller than 10MB
          </h2>
        </div>
        <div className="grid gap-2">
          <h4 className="text-center text-base-content text-sm font-medium leading-snug">
            Drag and Drop your file here or
          </h4>
          <p className="badge badge-dash badge-primary mx-auto my-2">
            {file ? file.name : "No file chosen"}
          </p>
          <div className="flex items-center justify-center">
            <label>
              <input
                type="file"
                hidden
                accept="image/png, image/jpeg"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <div className="btn btn-primary mt-2">Choose File</div>
            </label>
          </div>
          {file && (
            <button
              className="btn btn-secondary mt-4 w-1/4 mx-auto"
              onClick={predictDisease}
            >
              Upload File
            </button>
          )}
        </div>
      </div>
      <div className="mt-6">
        {prediction.predictedDisease && (
          <div className="bg-base-200/50 p-4 rounded-lg shadow-lg px-10">
            <h3 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6 rounded-t-lg">
              Prediction Results
            </h3>
            <p className="mb-2 text-center uppercase text-2xl">
              <strong>Predicted Disease:</strong> {prediction.predictedDisease}
            </p>
            <p className="mb-4 text-center uppercase text-2xl">
              <strong>Confidence:</strong> {prediction.confidence} %
            </p>

            <div className="border-t-2 border-base-300 pt-4">
              <h4 className="text-2xl font-semibold text-base-800 mb-2">
                Suggested Treatment
              </h4>

              {/* Dynamically displaying content for suggested treatment based on the predicted disease */}
              {prediction.predictedDisease === "Bacterial Blight" && (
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

              {prediction.predictedDisease === "Curl Virus" && (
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

              {prediction.predictedDisease === "Fussarium Wilt" && (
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

              {prediction.predictedDisease === "Healthy" && (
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
          </div>
        )}
      </div>
    </>
  );
};

export default function Predict() {
  return (
    <Layout>
      <PredictComponent />
    </Layout>
  );
}
