import { IconPlant } from "@tabler/icons-react";
import { useAuth } from "../../context/User";
import Layout from "./Layout";
import { useState } from "react";
import axios, { type AxiosResponse } from "axios";
import toast from "react-hot-toast";

const ProfileComponent = () => {
  const { user, setUser } = useAuth();
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [editUser, setEditUser] = useState({
    id: user?._id || "",
    name: user?.name || "",
    phone: user?.phone || "",
    profileImage: user?.profileImage || "",
  });

  const handleUpdate = async () => {
    try {
      const response = axios.put(
        `${import.meta.env.VITE_SERVER_URL}/api/helper/update`,
        { editUser },
        { withCredentials: true }
      );

      toast.promise(response, {
        loading: "Updating profile...",
        success: "Profile updated successfully 🎉",
        error: "Error updating profile",
      });

      const { data } = await response;
      setUser(data);
      (document.getElementById("edit_modal") as HTMLDialogElement).close();
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileImageChange = (folderName: string, imageName: string) => {
    if (!user?.name) {
      toast.error("Name is required for images");
      return;
    }
    if (profileImage) {
      if (profileImage.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      const imageResponse = axios.postForm(
        `${
          import.meta.env.VITE_SERVER_URL
        }/api/helper/upload-img?name=${imageName}&folderName=${folderName}`,
        { file: profileImage }
      );
      toast.promise(imageResponse, {
        loading: "Uploading Image...",
        success: (data: AxiosResponse) => {
          setProfileImage(data.data.path);
          setEditUser({ ...editUser, profileImage: data.data.path });
          return "Image Uploaded Successfully";
        },
        error: (err: unknown) => `This just happened: ${err}`,
      });
    }
  };

  return (
    <section className="relative pt-40 pb-24">
      {/* Cover image */}
      <img
        src="https://foundationfar.org/wp-content/uploads/2022/08/crops-2-1000x371.jpg"
        alt="cover-image"
        className="w-full absolute top-0 left-0 z-0 h-60 object-cover"
      />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        {/* Avatar */}
        <div className="flex items-center justify-center sm:justify-start relative z-10 mb-5">
          <img
            src={user?.profileImage}
            alt="user-avatar-image"
            className="border-4 border-solid border-base-content rounded-full object-cover h-40 w-40"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col sm:flex-row max-sm:gap-5 items-center justify-between mb-5">
          <div className="block">
            <h3 className="font-manrope font-bold text-4xl text-base-content mb-1">
              {user?.name}
            </h3>
            <p className="font-normal text-base leading-7 text-base-content/50">
              {user?.phone}
            </p>
            <p className="font-normal text-base leading-7 text-base-content/50">
              {user?.email}
            </p>
          </div>
          <button className="btn btn-secondary btn-lg">
            <IconPlant size={20} className="text-secondary-content" />
            <span className="px-2 font-medium text-base leading-7 text-secondary-content">
              Farmer
            </span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col lg:flex-row max-lg:gap-5 items-center justify-between py-0.5">
          <button
            className="btn btn-primary btn-outline"
            onClick={() =>
              (
                document.getElementById("edit_modal") as HTMLDialogElement
              ).showModal()
            }
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Modal */}
      <dialog id="edit_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4 text-center uppercase">
            Edit Profile
          </h3>
          <div className="form-control gap-3 space-y-3">
            <input
              type="text"
              placeholder="Name"
              className="input input-bordered w-full"
              value={editUser.name}
              onChange={(e) =>
                setEditUser({ ...editUser, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Phone"
              className="input input-bordered w-full"
              value={editUser.phone}
              onChange={(e) =>
                setEditUser({ ...editUser, phone: e.target.value })
              }
            />
            <fieldset className="fieldset flex flex-row gap-2">
              <legend className="fieldset-legend text-base">
                Profile Image
              </legend>
              <input
                type="file"
                className="file-input file-input-bordered file-input-primary w-full text-base-content"
                accept="image/* .jpg"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setProfileImage(file);
                }}
              />
              <button
                className="btn btn-primary"
                disabled={!user?.name && !profileImage}
                onClick={(e) => {
                  e.preventDefault();
                  handleProfileImageChange("profileImage", user?.name || "");
                }}
              >
                Upload
              </button>
            </fieldset>
          </div>
          <div className="modal-action">
            <button className="btn btn-success" onClick={handleUpdate}>
              Save
            </button>
            <form method="dialog">
              <button className="btn">Cancel</button>
            </form>
          </div>
        </div>
      </dialog>
    </section>
  );
};

export default function Profile() {
  return (
    <Layout>
      <ProfileComponent />
    </Layout>
  );
}
