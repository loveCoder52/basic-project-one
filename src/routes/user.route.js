import { Router } from "express";
import { saveUsername, updateUsername, deleteUsername, getAllUsers } from "../controllers/user.controller.js";
import { validateUserName } from "../middlewares/validate.middleware.js";

const router = Router()

router.post('/save-user', validateUserName, saveUsername);
router.patch('/update-user/:username', validateUserName, updateUsername);
router.delete('/delete-user/:username', deleteUsername)
router.get('/get-users', getAllUsers)

export default router;