import Image from "next/image";
import settings from "@/app/assets/icons/Settings2.svg";
import profile from "@/app/assets/images/profilestd.png";
import upload from "@/app/assets/icons/UploadSimple.svg";
import crayon from "@/app/assets/icons/Edit 2.svg";
import eyeClose from "@/app/assets/icons/eyeclose.svg";
import eyeOpen from "@/app/assets/icons/eye.svg";
import { useState } from "react";

export default function Settings() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthday: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [formErrors, setFormErrors] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthday: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    let errors = {};
    if (!formData.username) errors.username = "Username is required";
    if (!formData.firstName) errors.firstName = "First name is required";
    if (!formData.lastName) errors.lastName = "Last name is required";
    if (!formData.email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errors.email = "Email is invalid";
    if (!formData.phone) errors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone))
      errors.phone = "Phone number must be 10 digits";
    if (!formData.birthday) errors.birthday = "Birthday is required";
    if (!formData.currentPassword)
      errors.currentPassword = "Current password is required";
    if (!formData.newPassword) errors.newPassword = "New password is required";
    else if (formData.newPassword.length < 6)
      errors.newPassword = "New password must be at least 6 characters long";
    if (formData.newPassword !== formData.confirmPassword)
      errors.confirmPassword = "New password and confirmation do not match";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveChanges = () => {
    if (validateForm()) {
      // Save changes logic here
    }
  };

  return (
    <>
      <div className="flex flex-col gap-y-6 w-full">
        <div className="flex items-center gap-x-2">
          <Image src={settings} alt="settings" />
          <div className="text-[14pt]">Account Settings</div>
        </div>
        {error && (
          <div className="w-full bg-red-500 text-white text-center py-2">
            {error}
          </div>
        )}
        <div className="w-full flex justify-center items-center">
          <div className="w-full flex">
            <div className="w-[50%] flex flex-col justify-center items-center mt-6 gap-y-4">
              <div className="flex w-full gap-x-6 justify-center">
                <div className="flex flex-col gap-y-4 w-[41%]">
                  <div className="flex flex-col gap-y-2 relative">
                    <label className="text-gray-500 text-[12pt]">
                      Username
                    </label>
                    <input
                      type="text"
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                      placeholder="Enter your username"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                    />
                    {formErrors.username && (
                      <span className="text-red-500 text-sm absolute right-0 top-0">
                        {formErrors.username}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-y-2 relative">
                    <label className="text-gray-500 text-[12pt]">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                      placeholder="Enter your first name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                    {formErrors.firstName && (
                      <span className="text-red-500 text-sm absolute right-0 top-0">
                        {formErrors.firstName}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-y-2 relative">
                    <label className="text-gray-500 text-[12pt]">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                      placeholder="Enter your last name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                    {formErrors.lastName && (
                      <span className="text-red-500 text-sm absolute right-0 top-0">
                        {formErrors.lastName}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-y-4 w-[35%]">
                  <div className="relative">
                    <Image
                      src={profile}
                      alt="Profile"
                      className="w-28 h-28 rounded-full object-cover"
                    />
                    <div className="absolute inset-0 flex justify-center items-center">
                      <Image src={crayon} alt="Edit" className="w-6 h-6" />
                    </div>
                  </div>
                  <button className="flex items-center gap-x-2 bg-gray-500 text-white text-[10pt] px-5 py-2 rounded">
                    <Image src={upload} alt="Upload" className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </button>
                  <p className="text-gray-500 text-[10pt] text-center">
                    Image size should be under 1MB and image ratio needs to be
                    1:1
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-y-4 w-[80%]">
                <div className="flex flex-col gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt]">Email</label>
                  <input
                    type="email"
                    className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                    placeholder="Enter your email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {formErrors.email && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.email}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt]">Number</label>
                  <input
                    type="tel"
                    className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                    placeholder="Enter your phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  {formErrors.phone && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.phone}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt]">Birthday</label>
                  <input
                    type="date"
                    className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all"
                    name="birthday"
                    value={formData.birthday}
                    onChange={handleInputChange}
                  />
                  {formErrors.birthday && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.birthday}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="w-px bg-gray-400"></div>
            <div className="flex flex-col items-center w-[50%] p-6">
              <div className="text-[12pt] font-bold mb-6">Change Password</div>
              <div className="flex flex-col items-center gap-y-6 w-[70%]">
                <div className="flex flex-col items-center w-full gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt] self-start">
                    Current Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all w-full"
                      placeholder="Enter your current password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                    />
                    <div
                      className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer"
                      onClick={() =>
                        setShowCurrentPassword(!showCurrentPassword)
                      }
                    >
                      <Image
                        src={showCurrentPassword ? eyeOpen : eyeClose}
                        alt="Toggle Visibility"
                        className="w-5 h-5"
                      />
                    </div>
                  </div>
                  {formErrors.currentPassword && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.currentPassword}
                    </span>
                  )}
                </div>
                <div className="flex flex-col items-center w-full gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt] self-start">
                    New Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all w-full"
                      placeholder="Enter your new password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                    />
                    <div
                      className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      <Image
                        src={showNewPassword ? eyeOpen : eyeClose}
                        alt="Toggle Visibility"
                        className="w-5 h-5"
                      />
                    </div>
                  </div>
                  {formErrors.newPassword && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.newPassword}
                    </span>
                  )}
                </div>
                <div className="flex flex-col items-center w-full gap-y-2 relative">
                  <label className="text-gray-500 text-[12pt] self-start">
                    Confirm Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      className="text-[12pt] text-black outline-none border-b border-gray-300 focus:border-[#00977D] pb-1 transition-all w-full"
                      placeholder="Confirm your new password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                    />
                    <div
                      className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      <Image
                        src={showConfirmPassword ? eyeOpen : eyeClose}
                        alt="Toggle Visibility"
                        className="w-5 h-5"
                      />
                    </div>
                  </div>
                  {formErrors.confirmPassword && (
                    <span className="text-red-500 text-sm absolute right-0 top-0">
                      {formErrors.confirmPassword}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-center">
          <button
            className="text-white bg-[#00977D] w-[15%] p-3 rounded-full"
            onClick={handleSaveChanges}
          >
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}
