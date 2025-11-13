import React, { useEffect, useState } from "react";
import "./update.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const UpdateUser = () => {
  const [user, setUser] = useState({ name: "", number: "", email: "" });
  const navigate = useNavigate();
  const { id } = useParams();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/users/${id}`)
      .then((response) => setUser(response.data))
      .catch((error) => console.log(error));
  }, [id]);

  const submitForm = async (e) => {
    e.preventDefault();
    if (!user.name || !user.number || !user.email) {
      return toast.error("All fields are required!", { position: "top-right" });
    }

    try {
      await axios.put(`http://localhost:8000/api/users/${id}`, user, {
        headers: { "Content-Type": "application/json" },
      });
      toast.success("Contact updated successfully!", { position: "top-right" });
      navigate("/", { state: { refresh: true } });
    } catch (error) {
      console.log(error);
      toast.error("Failed to update contact!", { position: "top-right" });
    }
  };

  return (
    <div className="addUser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> Back
      </Link>

      <h3>Update Contact</h3>
      <form className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={user.name || ""}
            onChange={inputHandler}
            name="name"
            placeholder="Enter Name"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="number">Number:</label>
          <input
            type="number"
            id="number"
            value={user.number || ""}
            onChange={inputHandler}
            name="number"
            placeholder="Enter Number"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="email">E-mail:</label>
          <input
            type="email"
            id="email"
            value={user.email || ""}
            onChange={inputHandler}
            name="email"
            placeholder="Enter Email"
          />
        </div>

        <div className="inputGroup">
          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUser;
