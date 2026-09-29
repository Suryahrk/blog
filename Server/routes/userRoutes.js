// routes/userRoutes.js
import express from "express";
import { registerUser, listUsers, login , getUserDetailsById} from "../controller/userController.js";

const router = express.Router();

router.post("/registerUser", registerUser);
router.post("/listUsers", listUsers);
router.post("/login", login);
router.get("/getUserDetailsById/:userId", getUserDetailsById);

export default router;
