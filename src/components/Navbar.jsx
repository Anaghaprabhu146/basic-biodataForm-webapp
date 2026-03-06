import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/Authcontex";


const Navbar = () => {

  const { logout, token } = useContext(AuthContext);

  return (

    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <h1 className="font-bold text-xl">Biodata App</h1>

      <div className="flex gap-4">

        <Link to="/" className="text-white no-underline hover:no-underline  ">Home</Link>

        <Link to="/add-biodata" className="text-white ">Add Biodata</Link>

        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <>
            <Link to="/login"className="text-white ">Login</Link>
            <Link to="/register"className="text-white ">Register</Link>
          </>
        )}

      </div>

    </div>

  );
};

export default Navbar;