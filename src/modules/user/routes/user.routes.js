import express from "express";
import { loginUser, registerUser } from "../controllers/user.controller.js";
import validate from "../../../middleware/validate.js";
import { loginSchema, userSchema } from "../../../schema/userSchema.js";

const router = express.Router();

router.post("/register", validate(userSchema), registerUser, (req, res) => {
  console.log(req);
});
router.post("/login", validate(loginSchema), loginUser);

export default router;
