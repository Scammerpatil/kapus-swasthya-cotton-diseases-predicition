import Layout from "./Layout";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

interface Disease {
  display_name: string;
  cause_html: string;
  remedies_html: string;
  fertilizer_html: string;
  notes_html: string;
}

const ManageDiseaseComponent = () => {
  const [diseasesData, setDiseasesData] = useState<Record<string, Disease>>({});
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);
  const [formData, setFormData] = useState<Disease | null>(null);

  const fetchDiseases = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/admin/diseases`,
        { withCredentials: true }
      );
      setDiseasesData(response.data);
    } catch (error) {
      console.error("Error fetching diseases:", error);
      toast.error("Failed to load disease data");
    }
  };

  useEffect(() => {
    fetchDiseases();
  }, []);

  const handleEdit = (key: string) => {
    setSelectedDisease(key);
    setFormData(diseasesData[key]);
  };

  const handleChange = (field: keyof Disease, value: string) => {
    if (!formData) return;
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = async () => {
    if (!selectedDisease || !formData) return;

    try {
      await axios.put(
        `${
          import.meta.env.VITE_SERVER_URL
        }/api/admin/diseases/${selectedDisease}`,
        formData
      );
      toast.success("Disease updated successfully ✅");
      setDiseasesData({ ...diseasesData, [selectedDisease]: formData });
      setSelectedDisease(null);
    } catch (error) {
      console.error("Error updating disease:", error);
      toast.error("Failed to update disease ❌");
    }
  };

  return (
    <>
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Manage Diseases ⭐
      </h1>

      <div className="p-6">
        {/* List Diseases */}
        <div className="overflow-x-auto shadow rounded-lg border">
          <table className="table table-zebra w-full border bg-base-100 px-10">
            <thead className="bg-base-200">
              <tr>
                <th>Disease</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(diseasesData).map((key) => (
                <tr key={key}>
                  <td className="font-semibold">
                    {diseasesData[key].display_name}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleEdit(key)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {Object.keys(diseasesData).length === 0 && (
                <tr>
                  <td colSpan={2} className="text-center py-4">
                    No disease data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Edit Modal */}
        {selectedDisease && formData && (
          <dialog id="disease_modal" open className="modal">
            <div className="modal-box w-11/12 max-w-5xl">
              <h2 className="text-xl font-bold mb-4">
                Editing: {formData.display_name}
              </h2>

              <div className="space-y-3">
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  value={formData.cause_html}
                  onChange={(e) => handleChange("cause_html", e.target.value)}
                />
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  value={formData.remedies_html}
                  onChange={(e) =>
                    handleChange("remedies_html", e.target.value)
                  }
                />
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  value={formData.fertilizer_html}
                  onChange={(e) =>
                    handleChange("fertilizer_html", e.target.value)
                  }
                />
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  value={formData.notes_html}
                  onChange={(e) => handleChange("notes_html", e.target.value)}
                />
              </div>

              <div className="modal-action">
                <button className="btn btn-success" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="btn"
                  onClick={() => setSelectedDisease(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </>
  );
};

export default function DiseasesManagement() {
  return (
    <Layout>
      <ManageDiseaseComponent />
    </Layout>
  );
}
