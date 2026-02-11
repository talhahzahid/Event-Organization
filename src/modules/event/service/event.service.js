import Event from "../model/event.model.js";
import moment from "moment";
export const createEventService = async (eventData, transaction = null) => {
  const eventDate = new Date(eventData?.date);
  const now = new Date();
  console.log(now, "now");

  if (isNaN(eventDate.getTime())) {
    const error = new Error("Invalid event date");
    error.statusCode = 400;
    throw error;
  }

  if (eventDate <= now) {
    const error = new Error("Event date must be in the future");
    error.statusCode = 400;
    throw error;
  }

  const e = eventData?.date ? moment(eventData.date).format("YYYY-MM-DD") : "";
  console.log(e, "date");
  const existingEvent = await Event.findOne({
    where: {
      date: e,
      orgId: eventData.orgId,
    },
    transaction,
  });

  if (existingEvent) {
    const error = new Error(
      "This organization already has an event scheduled for this date",
    );
    error.statusCode = 400;
    throw error;
  }

  const body = {
    title: eventData.title.trim(),
    description: eventData.description,
    date: eventData.date,
    time: eventData.time,
    location: eventData.location,
    category: eventData.category,
    totalCapacity: eventData.totalCapacity,
    availableSlots: eventData.totalCapacity,
    ticketPrice: eventData.ticketPrice || 0,
    status: eventData.status || "published",
    orgId: eventData.orgId,
    createdBy: eventData.createdBy,
  };

  return await Event.create(body, { transaction });
};

export const getEventService = async (eventData) => {
  console.log(eventData)
  const page = Number(eventData?.page);
  const limit = Number(eventData?.limit) || 10;
  const offset = (page - 1) * limit;
  const getAllEvent = await Event.findAndCountAll({
    
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    
  });
  return getAllEvent;
};
