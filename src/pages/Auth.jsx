import { useState, useContext } from "react";
import { registerUser, loginUser } from "../services/allApi";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontex";
import Navbar from "../components/Navbar";

const Auth = ({ register }) => {

  const navigate = useNavigate();
  const { saveToken } = useContext(AuthContext);

  const [data, setData] = useState({
    userName: "",
    email: "",
    password: ""
  });

  const handleRegister = async () => {

    try{

      const res = await registerUser(data);

      if(res.status === 201){
        alert("Register Success");
        navigate("/login");
      }

    }catch(err){
      alert("Registration failed");
    }

  };

  const handleLogin = async () => {

    try{

      const res = await loginUser({
        email: data.email,
        password: data.password
      });

      if(res.status === 200){

        saveToken(res.data.token);

        if(res.data.existingUser.userType === "admin"){
          navigate("/admin");
        }else{
          navigate("/");
        }

      }

    }catch(err){

      
      alert(" Please register.");

    }

  };

  return (
  <>
  <Navbar/>

    <div className="flex flex-col items-center justify-center h-screen">

      <h2 className="text-2xl mb-4">
        {register ? "Register" : "Login"}
      </h2>

      {register &&
        <input
          placeholder="Username"
          onChange={(e)=>setData({...data,userName:e.target.value})}
          className="border p-2 m-2"
        />
      }

      <input
        placeholder="Email"
        onChange={(e)=>setData({...data,email:e.target.value})}
        className="border p-2 m-2"
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e)=>setData({...data,password:e.target.value})}
        className="border p-2 m-2"
      />

      {register ?

        <button onClick={handleRegister} className="bg-green-500 text-white p-2 mt-2">
          Register
        </button>

        :

        <button onClick={handleLogin} className="bg-blue-500 text-white p-2 mt-2">
          Login
        </button>

      }

    </div>
  </>
  );
};

export default Auth;