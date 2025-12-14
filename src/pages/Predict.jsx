import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Predict = () => {
  const [result, setResult] = useState("");

  const handlePredict = (e) => {
    e.preventDefault();
    setResult("Rice");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col">
      <Navbar />

      {/* ===== PAGE TITLE ===== */}
      <section className="text-center py-14">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Predict Best Crop
        </h1>
        <p className="text-gray-600">
          Enter soil nutrients and weather conditions
        </p>
      </section>

      {/* ===== FORM CARD ===== */}
      <section className="flex-grow flex justify-center px-4 pb-20">
        <form
          onSubmit={handlePredict}
          className="w-full max-w-3xl 
          bg-white/70 backdrop-blur-md 
          border border-white rounded-2xl 
          shadow-xl p-8 md:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {[
              "Nitrogen (N)",
              "Phosphorus (P)",
              "Potassium (K)",
              "Temperature (°C)",
              "Humidity (%)",
              "Rainfall (mm)",
            ].map((label) => (
              <input
                key={label}
                type="number"
                placeholder={label}
                className="w-full px-4 py-3 rounded-xl 
                border border-gray-300 
                focus:outline-none focus:ring-2 focus:ring-green-400
                transition"
                required
              />
            ))}
          </div>

          {/* ===== BUTTON ===== */}
          <button
            type="submit"
            className="mt-10 w-full inline-flex items-center justify-center gap-2
            bg-gradient-to-r from-green-600 to-emerald-500 
            text-white py-4 rounded-xl font-semibold text-lg
            shadow-lg hover:shadow-xl hover:-translate-y-0.5
            transition-all duration-300"
          >
            Predict Crop
            <span className="text-xl">🌱</span>
          </button>

          {/* ===== RESULT ===== */}
          {result && (
            <div className="mt-10 text-center bg-green-50 border 
            border-green-200 rounded-xl py-6">
              <p className="text-gray-600">Recommended Crop</p>
              <h2 className="text-3xl font-bold text-green-700 mt-1">
                {result}
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Model Accuracy: 92%
              </p>
            </div>
          )}
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Predict;
