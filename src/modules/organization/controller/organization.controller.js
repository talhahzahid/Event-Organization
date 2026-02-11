import { createOrganizationService } from "../service/organization.service.js";

const createOrganization = async (req, res) => {
  console.log(req.body)
  try {
    const result = await createOrganizationService(req.body);
    return res.status(201).json({
      message: "Organization Created Successfully",
      data: result,
    });
  } catch (error) {
    return res.status(error.statuscode || 500).json({
      message: error?.message || "Internal Server Error",
    });
  }
};

export default createOrganization;
