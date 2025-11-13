import React, { useEffect, useState } from 'react'
import "./User.css"
import axios from "axios"
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-hot-toast'
const User = () => {

    const [users, setUsers] = useState([])
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(()=>{
        const fetchData = async()=>{
            try {
              const response  = await axios.get("http://localhost:8000/api/users");
              setUsers(response.data)
            } catch (error) {
                console.log("Error while fetching data",error)
            }
        };
        fetchData()
    },[location.state])

    const deleteUser = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/users/${id}`);
            setUsers(users.filter(user => user._id !== id));
            toast.success("Contact deleted successfully!", { position: "top-right" });
        } catch (error) {
            console.log("Error deleting user", error);
            toast.error("Failed to delete contact!", { position: "top-right" });
        }
    };

  return (
    <>
        <h1>Contact App</h1>
        <div className='userTable'>
        <Link to="/adduser" type="button" className="btn btn-primary">Add Contact
            <i className="fa-solid fa-user-plus"></i>
        </Link>

        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th scope='col'>S.No.</th>
                    <th scope='col'>Name</th>
                    <th scope='col'>Number</th>
                    <th scope='col'>Email</th>
                    <th scope='col'>Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user,index)=>{
                   return(
                    <tr key={user._id || index}>
                    <td>{index+1}</td>
                    <td>{user.name}</td>
                    <td>{user.number}</td>
                    <td>{user.email}</td>
                    <td className='actionButtons'>
                        <button type="button" className="btn btn-info" onClick={() => navigate(`/update/${user._id}`)}>
                            <i className="fa-regular fa-pen-to-square"></i>Edit
                        </button>

                        <button type="button" className="btn btn-danger" onClick={() => deleteUser(user._id)}>
                            <i className="fa-solid fa-trash"></i>
                        Del
                        </button>
                    </td>
                </tr>
                   )
                })}
            </tbody>
        </table>
        </div>
    </>
  )
}

export default User
