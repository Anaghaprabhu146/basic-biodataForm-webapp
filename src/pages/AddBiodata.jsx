import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { addBiodata } from "../services/allApi";

import Navbar from "../components/Navbar";
import { AuthContext } from "../context/Authcontex";

const AddBiodata = () => {

  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [data,setData] = useState({
    fullName:"",
    email:"",
    phone:"",
    dob:"",
    gender:"",
    address:"",
    image:null
  });

  const handleSubmit = async () => {

    // 🔴 check login
    if(!token){
      alert("Please login first");
      navigate("/login");
      return;
    }

    const formData = new FormData();

    Object.keys(data).forEach((key)=>{
      formData.append(key,data[key]);
    });

    try{

      const res = await addBiodata(formData,token);

      if(res.status === 200){
        alert("Biodata Added Successfully");
      }

    }catch(err){
      console.log(err);
      alert("Failed to add biodata");
    }

  };

  return (

    <>
      <Navbar/>

      <div className="flex flex-col items-center mt-10">

        <input
        placeholder="Full Name"
        onChange={(e)=>setData({...data,fullName:e.target.value})}
        className="border p-2 m-2"/>

        <input
        placeholder="Email"
        onChange={(e)=>setData({...data,email:e.target.value})}
        className="border p-2 m-2"/>

        <input
        placeholder="Phone"
        onChange={(e)=>setData({...data,phone:e.target.value})}
        className="border p-2 m-2"/>

        <input
        type="date"
        onChange={(e)=>setData({...data,dob:e.target.value})}
        className="border p-2 m-2"/>

        <input
        placeholder="Gender"
        onChange={(e)=>setData({...data,gender:e.target.value})}
        className="border p-2 m-2"/>

        <input
        placeholder="Address"
        onChange={(e)=>setData({...data,address:e.target.value})}
        className="border p-2 m-2"/>

        <input
        type="file"
        onChange={(e)=>setData({...data,image:e.target.files[0]})}
        className="border p-2 m-2"/>

        <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white p-2 rounded">
          Submit
        </button>

      </div>
    </>
  );
};

export default AddBiodata;