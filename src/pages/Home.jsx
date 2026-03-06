import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center p-6">

        <h1 className="text-5xl font-bold mb-4 text-gray-800">
          Welcome to Biodata Application
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Create and manage your biodata easily.
        </p>

        <div className="flex gap-6">

          <Link to="/add-biodata">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Create Biodata
            </button>
          </Link>

          <Link to="/my-biodata">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              View My Biodata
            </button>
          </Link>

        </div>

      </div>
    </>
  );
};

export default Home;