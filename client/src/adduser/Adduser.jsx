import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import "./adduser.css";

const AddUser = () => {
  const [user, setUser] = useState({ name: "", number: "", email: "" });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    if (!user.name || !user.number || !user.email) {
      return toast.error("All fields are required!", { position: "top-right" });
    }

    try {
      await axios.post("http://localhost:8000/api/users", user, {
        headers: { "Content-Type": "application/json" },
      });
      toast.success("Contact added successfully!", { position: "top-right" });
      navigate("/", { state: { refresh: true } });
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <div className="addUser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> Back
      </Link>

      <h3>Add New Contact</h3>
      <form className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            onChange={inputHandler}
            placeholder="Enter Name"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="number">Number:</label>
          <input
            type="number"
            id="number"
            name="number"
            onChange={inputHandler}
            placeholder="Enter Number"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="email">E-mail:</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={inputHandler}
            placeholder="Enter Email"
          />
        </div>

        <div className="inputGroup">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
