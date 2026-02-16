import React, { useState } from "react";
import { User, Mail, Phone, MapPin, X } from "lucide-react";
import toast from "react-hot-toast";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Admin User",
    email: "admin@example.com",
    phone: "+91 9876543210",
    role: "Administrator",
    location: "Chennai, India",
    joined: "January 2026",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    toast.success("Profile Updated Successfully!");
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white text-indigo-600 rounded-full flex items-center justify-center text-4xl font-bold shadow-md">
            {user.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="opacity-90">{user.role}</p>
            <p className="text-sm opacity-80 mt-1">
              Joined {user.joined}
            </p>
          </div>
        </div>
      </div>

      {/* Details Card */}
      <div className="bg-white mt-8 rounded-2xl shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-700">
            Profile Information
          </h2>

          <button
            onClick={() => setIsEditing(true)}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow transition"
          >
            Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-600">
          <div className="flex items-center gap-4">
            <Mail className="text-indigo-500" />
            <span>{user.email}</span>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-green-500" />
            <span>{user.phone}</span>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-red-500" />
            <span>{user.location}</span>
          </div>

          <div className="flex items-center gap-4">
            <User className="text-purple-500" />
            <span>{user.role}</span>
          </div>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8 relative animate-fadeIn">
            
            {/* Close */}
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
            >
              <X />
            </button>

            <h2 className="text-2xl font-semibold mb-6 text-gray-700">
              Edit Profile
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="text"
                name="location"
                value={user.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setIsEditing(false)}
                className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
