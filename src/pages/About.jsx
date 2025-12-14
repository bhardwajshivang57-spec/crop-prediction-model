import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col">
      <Navbar />

      {/* ===== PAGE HEADER ===== */}
      <section className="text-center py-20 px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          About Crop Prediction Model
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          The Crop Prediction Model is a smart agriculture-based web application
          designed to help farmers choose the most suitable crop using soil and
          weather data.
        </p>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="flex-grow px-6 md:px-24 pb-24">

        {/* WHAT IS */}
        <div className="bg-white rounded-2xl shadow-md p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            What is Crop Prediction Model?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Crop prediction is the process of recommending the best crop to grow
            based on soil nutrients and environmental conditions. This project
            analyzes key parameters such as Nitrogen (N), Phosphorus (P),
            Potassium (K), temperature, humidity, and rainfall to predict the
            most suitable crop for higher yield and reduced risk.
          </p>
        </div>

        {/* PROBLEM */}
        <div className="bg-white rounded-2xl shadow-md p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            Problem Statement
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Farmers often rely on traditional methods and experience for crop
            selection, which may lead to poor yield due to unpredictable weather
            and lack of soil knowledge.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Unpredictable climate conditions</li>
            <li>Wrong crop selection</li>
            <li>Low agricultural productivity</li>
            <li>Lack of data-driven decision support</li>
          </ul>
        </div>

        {/* SOLUTION */}
        <div className="bg-white rounded-2xl shadow-md p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            Proposed Solution
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            The Crop Prediction Model provides a data-driven solution using
            machine learning concepts. By analyzing historical agricultural
            data, the system predicts the most suitable crop for given soil and
            weather conditions.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Reduces risk of crop failure</li>
            <li>Improves crop productivity</li>
            <li>Helps farmers take informed decisions</li>
            <li>User-friendly web interface</li>
          </ul>
        </div>

        {/* HOW IT WORKS */}
        <div className="bg-white rounded-2xl shadow-md p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            How the System Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <h3 className="font-semibold mb-2">Step 1</h3>
              <p className="text-gray-600 text-sm">
                User enters soil and weather data
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Step 2</h3>
              <p className="text-gray-600 text-sm">
                Data is processed by the system
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Step 3</h3>
              <p className="text-gray-600 text-sm">
                Prediction logic analyzes inputs
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Step 4</h3>
              <p className="text-gray-600 text-sm">
                Best suitable crop is displayed
              </p>
            </div>
          </div>
        </div>

        {/* TECHNOLOGY */}
        <div className="bg-white rounded-2xl shadow-md p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            Technology Stack
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>React.js – Frontend development</li>
            <li>Tailwind CSS – Styling</li>
            <li>Machine Learning – Crop prediction logic</li>
            <li>Python & Flask – Backend (future scope)</li>
          </ul>
        </div>

        {/* ===== PROJECT CREDIT ===== */}
        <p className="text-sm text-gray-500 mt-20 text-center">
          Project designed and primarily implemented by{" "}
          <span className="font-medium text-gray-700">
            Shivang Bhardwaj
          </span>{" "}
          (<span className="text-gray-600">
            bhardwajshivang57@gmail.com
          </span>)
        </p>

      </section>

      <Footer />
    </div>
  );
};

export default About;
