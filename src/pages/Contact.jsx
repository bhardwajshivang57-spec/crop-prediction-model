import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen w-full bg-green-100 flex flex-col">
      <Navbar />

      {/* ===== CENTER SECTION ===== */}
      <section className="flex-grow flex items-center justify-center px-6">

        {/* MAIN CARD */}
        <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-10 md:p-12 text-center">

          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Project Team
          </h1>

          <p className="text-gray-600 mb-10">
            This project is developed by a group of Btech(CSE-DataScience),3rd year.
          </p>

          {/* TEAM MEMBERS */}
          <div className="space-y-6 text-gray-700">

            {/* Member 1 */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-semibold">Shashwat Tripathi</p>
              <p className="text-sm text-gray-600">Roll No: 2301321540046</p>
              <p className="text-sm text-gray-600">Email: tripathishshwat39@gmail.com</p>
            </div>

            {/* Member 2 */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-semibold">Shivang Bhardwaj</p>
              <p className="text-sm text-gray-600">Roll No: 2301321540047</p>
              <p className="text-sm text-gray-600">Email: bhardwajshivang57@gmail.com</p>
            </div>

            {/* Member 3 */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-semibold">Riya Katiyar</p>
              <p className="text-sm text-gray-600">Roll No: 2301321540037</p>
              <p className="text-sm text-gray-600">Email: member3@email.com</p>
            </div>

            {/* Member 4 */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-semibold">Ruchika Kumari</p>
              <p className="text-sm text-gray-600">Roll No: 2301321540038</p>
              <p className="text-sm text-gray-600">Email: member4@email.com</p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
