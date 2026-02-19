import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import sequelize from "./src/config/database.js";
import User from "./src/modules/user/models/user.model.js";
import Organization from "./src/modules/organization/models/organization.model.js";
import Event from "./src/modules/event/model/event.model.js";
import Booking from "./src/modules/booking/model/booking.model.js";
import bookingRouter from "./src/modules/booking/routes/booking.routes.js";
import userRouter from "./src/modules/user/routes/user.routes.js";
import orgRouter from "./src/modules/organization/routes/organization.routes.js";
import eventRouter from "./src/modules/event/routes/event.routes.js";
import cookieParser from "cookie-parser";
import "./src/utils/bookingCleanup.js";
import cors from "cors";
import { handleStripeWebhook } from "./src/utils/stripe.webhook.js";

const app = express();
const port = 9001;


app.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  handleStripeWebhook
);


app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is running");
});

// routes
app.use("/user", userRouter);
app.use("/organization", orgRouter);
app.use("/event", eventRouter);
app.use("/api", bookingRouter);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ DB Connection has been established.");
    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

startServer();