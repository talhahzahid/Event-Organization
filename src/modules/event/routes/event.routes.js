import express from "express";
import { eventSchema } from "../../../schema/eventSchema.js";
import {
  eventController,
  getAllEventController,
} from "../controller/event.controller.js";
import validate from "../../../middleware/validate.js";
const router = express.Router();

router.post("/create", validate(eventSchema), eventController, (req, res) => {
  console.log("I am in");
});
router.get("/getAll" , getAllEventController);
export default router;
