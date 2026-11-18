import axios from "axios";
import { useState } from "react";

function Register() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "ADMIN",
  });
  const [userID, setUserID] = useState("");

  function onChangeValue(e) {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/users/register",
        user
      );

      console.log("Response:", res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }
  // async function getUser() {
  //   const res = await axios.get(
  //     `https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers/${userID}`
  //   );
  // }
  return (
    <div>
      <h1>Hello From Frontend</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Enter username"
          onChange={onChangeValue}
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={onChangeValue}
        />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={onChangeValue}
        />
        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
