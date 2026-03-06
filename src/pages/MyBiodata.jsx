import React, { useEffect, useState } from "react"
import { getBiodata } from "../services/allApi"

const MyBiodata = () => {

  const [data, setData] = useState([])

  const token = localStorage.getItem("token")

  const fetchData = async () => {

    const result = await getBiodata(token)

    if (result.status === 200) {
      setData(result.data)
    }

  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>

      <h2>My Biodata</h2>

      {data.map((item) => (
        <div key={item._id}>

          <img
            src={`http://localhost:3000/uploads/${item.image}`}
            width="150"
          />

          <p>Name : {item.fullName}</p>
          <p>Email : {item.email}</p>
          <p>Phone : {item.phone}</p>
          <p>DOB : {item.dob}</p>
          <p>Gender : {item.gender}</p>
          <p>Address : {item.address}</p>

        </div>
      ))}

    </div>
  )
}

export default MyBiodata