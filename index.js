import express from "express";
import sequelize from "./src/config/database.js";
const app = express();
const port = 9000;

app.get("/", (req, res) => {
  res.send("Server is running");
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

startServer();
