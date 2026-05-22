import { useRef, useState, useEffect } from "react";
import { Upload } from "lucide-react";

const ProfileImageUpload = ({ value, onChange, alt = "Profile" }) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(value || "");

  useEffect(() => {
    if (value) {
      setPreview(value);
    }
  }, [value]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG or GIF files are allowed.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    const reader = new FileReader();
    reader.onloadend = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-6">
      <div className="relative">
        <img
          src={preview || "/placeholder-profile.jpg"}
          alt={alt}
          className="w-24 h-24 rounded-full object-cover border-2 border-gray-100"
          onError={(e) => {
            e.target.src = "/placeholder-profile.jpg";
          }}
        />
      </div>

      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif"
          className="hidden"
          onChange={handleImageChange}
        />

        <button
          type="button"
          onClick={handleUploadClick}
          className="inline-flex items-center gap-2 rounded-full bg-[#E07B54] px-5 py-2 text-white font-medium hover:opacity-90 transition-all shadow-sm"
        >
          <Upload size={18} />
          Upload New Photo
        </button>

        <p className="mt-2 text-sm text-gray-500">
          JPG, PNG or GIF. Max size 2MB. Recommended: 400x400px
        </p>
      </div>
    </div>
  );
};

export default ProfileImageUpload;
