
// "use client";
// import { useState } from "react";

// export default function Home() {
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     email: "",
//     phone: "",
//     country: "",
//     github: "",
//     twitter: "",
//     linkedin: "",
//     description: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await fetch("/api/profile", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });

//     if (res.ok) {
//       alert("Profile saved successfully!");
//     } else {
//       alert("Failed to save profile.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-pink-500 p-6">
//       <div className="bg-white shadow-xl rounded-lg p-8 max-w-lg w-full">
//         <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//           🌟 Create Your Profile
//         </h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Full Name */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Full Name</label>
//             <input
//               type="text"
//               name="name"
//               placeholder="e.g. John Doe"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />
//           </div>

//           {/* Age */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Age</label>
//             <input
//               type="number"
//               name="age"
//               placeholder="23"
//               value={formData.age}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="example@email.com"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Phone</label>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="+91 9876543210"
//               value={formData.phone}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>

//           {/* Country */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Country</label>
//             <input
//               type="text"
//               name="country"
//               placeholder="India"
//               value={formData.country}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>

//           {/* Social Links */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">GitHub</label>
//             <input
//               type="url"
//               name="github"
//               placeholder="https://github.com/username"
//               value={formData.github}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">Twitter</label>
//             <input
//               type="url"
//               name="twitter"
//               placeholder="https://twitter.com/username"
//               value={formData.twitter}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">LinkedIn</label>
//             <input
//               type="url"
//               name="linkedin"
//               placeholder="https://linkedin.com/in/username"
//               value={formData.linkedin}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-1">About You</label>
//             <textarea
//               name="description"
//               placeholder="Tell us about yourself..."
//               value={formData.description}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2 h-24 resize-none focus:ring-2 focus:ring-indigo-400 outline-none"
//             />
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-all"
//           >
//             Submit 🚀
//           </button>
//         </form>

//         {/* Live Preview */}
//         <div className="mt-6 p-4 bg-gray-100 rounded-md">
//           <h2 className="text-lg font-semibold mb-2">👀 Preview</h2>
//           <p className="text-gray-800">
//             {formData.name && formData.age
//               ? `${formData.name} (${formData.age})`
//               : "Your name (age) will appear here"}
//           </p>
//           {formData.email && <p className="text-gray-600">📧 {formData.email}</p>}
//           {formData.phone && <p className="text-gray-600">📞 {formData.phone}</p>}
//           {formData.country && <p className="text-gray-600">🌍 {formData.country}</p>}
//           {formData.description && (
//             <p className="mt-2 text-gray-600">{formData.description}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    country: "",
    github: "",
    twitter: "",
    linkedin: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Profile saved successfully!");
    } else {
      alert("Failed to save profile.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 🎥 Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="scenery.mp4" type="video/mp4" />
      </video>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Form */}
      <div className="relative bg-white/90 backdrop-blur-md shadow-xl rounded-lg p-8 max-w-lg w-full z-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🌟 Create Your Profile
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              placeholder="23"
              value={formData.age}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 9876543210"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Country */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Country</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            >
              <option value="">Select your country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>
          </div>

          {/* Socials */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">GitHub</label>
            <input
              type="url"
              name="github"
              placeholder="https://github.com/username"
              value={formData.github}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Twitter</label>
            <input
              type="url"
              name="twitter"
              placeholder="https://twitter.com/username"
              value={formData.twitter}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">LinkedIn</label>
            <input
              type="url"
              name="linkedin"
              placeholder="https://linkedin.com/in/username"
              value={formData.linkedin}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">About You</label>
            <textarea
              name="description"
              placeholder="Tell us about yourself..."
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 h-24 resize-none focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-all"
          >
            Submit 🚀
          </button>
        </form>
      </div>
    </div>
  );
}
