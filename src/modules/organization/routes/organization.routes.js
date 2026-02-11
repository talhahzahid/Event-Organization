import express from "express";
import createOrganization from "../controller/organization.controller.js";
import validate from "../../../middleware/validate.js";
import { organizationSchema } from "../../../schema/organizationSchema.js";

const router = express.Router();

router.post("/create", validate(organizationSchema), createOrganization);

export default router;
