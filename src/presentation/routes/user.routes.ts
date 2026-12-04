import { Router } from "express";
import { userController } from "../controllers/userController.js";
import { authHeader } from "../middlewares/auth/auth.js";


const routeUser = Router();


const usercontroll = new userController();

routeUser.get("/", usercontroll.test);
routeUser.post("/create", usercontroll.create);
routeUser.post("/login", usercontroll.login);
routeUser.put("/changeName", authHeader, usercontroll.updateNameLastName);
routeUser.put("/changeEmail",authHeader, usercontroll.updateEmail);
routeUser.put("/delete",authHeader, usercontroll.delete);
routeUser.get("/searchUser",authHeader, usercontroll.searchUser);

export default routeUser;