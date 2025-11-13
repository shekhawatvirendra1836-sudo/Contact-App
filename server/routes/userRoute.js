import express from "express";
import {
  create,
  deleteUser,
  getAllUsers,
  getUserById,
  update,
} from "../controller/userController.js";

const route = express.Router();

route.route('/users').get(getAllUsers).post(create);
route.route('/users/:id').get(getUserById).put(update).delete(deleteUser);

export default route;
