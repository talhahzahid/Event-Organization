import {
  createEventService,
  getEventService,
} from "../service/event.service.js";

export const eventController = async (req, res) => {
  try {
    const result = await createEventService(req.body);
    return res.status(201).json({
      message: "Event Created Successfully",
      data: result,
    });
  } catch (error) {
    return res.status(error.statuscode || 500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

export const getAllEventController = async (req, res) => {
  try {
    const result = await getEventService(req?.query);
    return res
      .status(200)
      .json({ message: "Event Fetch Successfully", Data: result });
  } catch (error) {
    return res.status(error.statuscode || 500).json({
      message: error.message || "Internal Server Error",
    });
  }
};
