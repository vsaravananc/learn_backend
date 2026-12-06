import { Router } from "express";
import { register_user, login_user, uploadProfile } from "../controllers/auth_controllers.ts"
import { auth_error_middleware } from "../middlewares/auth_middlewares.ts";
import { brear_token_middleware } from "../middlewares/auth_brear_middlewares.ts";
import { upload } from "../configs/multer_config.ts";

const auth_Router: Router = Router()
auth_Router.post('/register', register_user)
auth_Router.post('/login', login_user)
auth_Router.use(brear_token_middleware)
auth_Router.post('/upload', upload.single('profile'), uploadProfile)
auth_Router.use(auth_error_middleware)
export default auth_Router  