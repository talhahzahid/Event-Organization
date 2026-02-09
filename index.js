import express, { urlencoded } from "express";
import sequelize from "./src/config/database.js";
import User from "./src/modules/user/models/user.model.js";
import Organization from "./src/modules/organization/models/organization.model.js";
import userRouter from "./src/modules/user/routes/user.routes.js";
import cookieParser from "cookie-parser";
const app = express();
const port = 9000;

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is running");
});

// routes

app.use("/user", userRouter);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    // await sequelize.sync();
    // console.log("All models were synchronized successfully.");
    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

startServer();
