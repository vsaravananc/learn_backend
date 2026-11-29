import { Router } from "express";
import {register_user , login_user} from "../controllers/auth_controllers.ts"
import { auth_error_middleware } from "../middlewares/auth_middlewares.ts";

const auth_Router: Router = Router()
auth_Router.post('/register', register_user)
auth_Router.post('/login', login_user)
auth_Router.use(auth_error_middleware)
export default auth_Router  