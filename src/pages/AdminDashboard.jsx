import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/getAllBiodata",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE USER
  const deleteUser = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3000/deleteUser/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("User Deleted Successfully");

      fetchAll();

    } catch (error) {
      console.log(error);
    }
  };

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h2>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      {/* Table */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-gray-200 text-gray-700">

            <tr>

              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Phone</th>
              <th className="py-3 px-4 text-left">Gender</th>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Action</th>

            </tr>

          </thead>

          <tbody>

            {data.map((item) => (

              <tr key={item._id} className="border-t hover:bg-gray-100">

                <td className="py-3 px-4">{item.fullName}</td>
                <td className="py-3 px-4">{item.email}</td>
                <td className="py-3 px-4">{item.phone}</td>
                <td className="py-3 px-4">{item.gender}</td>

                <td className="py-3 px-4">
                  <img
                    src={`http://localhost:3000/uploads/${item.image}`}
                    alt="profile"
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                <td className="py-3 px-4">

                  <button
                    onClick={() => deleteUser(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
};

export default AdminDashboard;