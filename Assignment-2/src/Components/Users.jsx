import axios from "axios";
import React, { useEffect, useState } from "react";

const Users = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setData(res.data.slice(0, 5));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (setLoading) {
        alert("data is being loaded");
    }
    fetchData();
  }, []);
  return (
    <div className="Card" style={{display:"flex" , justifyContent:"space-around",alignItems:"center" ,textAlign:"center"
    }}>
      {data.map((user) => (
        <div key={user.id} style={{border:"1px solid" , padding:"2rem"}}>
          <h3>Name : {user.name}</h3>
          <p>Email : {user.email}</p>
          <p>Contact : {user.phone}</p>
          <p>Company : {user.company.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Users;
