import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-100 via-white to-green-200 flex flex-col">

      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-14 py-20 min-h-[85vh]">

        {/* background glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40"></div>

        {/* LEFT CONTENT */}
        <div className="md:w-1/2 text-center md:text-left relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-5 leading-tight">
            Crop Prediction <br /> Model
          </h1>

          <p className="text-gray-600 mb-8 max-w-xl">
            Predict the best crop using soil nutrients and weather
            conditions with the help of data analysis and smart
            prediction techniques.
          </p>

          <Link
            to="/predict"
            className="inline-block bg-green-600 text-white px-7 py-5 rounded-lg font-medium hover:bg-green-700 transition"
          >
            Predict Crop
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative z-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2909/2909768.png"
            alt="Agriculture"
            className="w-64 md:w-72 opacity-90"
          />
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="px-12 -mt-20 z-10 relative">
        <div className="bg-white rounded-2xl shadow-lg py-10 grid grid-cols-2 md:grid-cols-4 text-center">
          <div>
            <h2 className="text-3xl font-bold text-green-700">90%+</h2>
            <p className="text-gray-600">Accuracy</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-green-700">10+</h2>
            <p className="text-gray-600">Crop Types</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-green-700">6</h2>
            <p className="text-gray-600">Inputs</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-green-700">ML</h2>
            <p className="text-gray-600">Based</p>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="px-14 py-20">
        <h2 className="text-2xl font-bold text-center mb-12">
          Key Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            ["🌱", "Soil Analysis", "Uses N, P, K values"],
            ["🌦", "Weather Data", "Temperature & Rainfall"],
            ["📊", "Smart Prediction", "Data-driven results"],
            ["🚜", "Better Yield", "Higher productivity"],
          ].map(([icon, title, desc]) => (
            <div
              key={title}
              className="bg-white/70 backdrop-blur-md p-6 rounded-2xl 
              shadow-md hover:shadow-xl hover:-translate-y-1 
              transition-all duration-300 text-center border border-white"
            >
              <div className="text-3xl">{icon}</div>
              <h3 className="font-semibold mt-3">{title}</h3>
              <p className="text-sm text-gray-600 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-white px-14 py-20">
        <h2 className="text-2xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            ["1️⃣", "Enter Data", "Soil & weather values"],
            ["2️⃣", "Analyze", "ML model processing"],
            ["3️⃣", "Predict", "Best crop selected"],
            ["4️⃣", "Grow", "Higher yield"],
          ].map(([icon, title, desc]) => (
            <div key={title}>
              <div className="text-3xl mb-2">{icon}</div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-gray-600 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-gradient-to-r from-green-500 to-emerald-400 text-white text-center py-16 rounded-t-[3rem]">
        <h2 className="text-2xl font-bold mb-4">
          Ready to Predict Your Crop?
        </h2>
        <p className="mb-6">
          Use our smart system to improve agricultural productivity.
        </p>
        <Link
          to="/predict"
          className="bg-white text-green-700 px-7 py-3 rounded-lg font-medium"
        >
          Start Prediction
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
