import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();
const sequelize = new Sequelize(
  process.env.DATABASE,
  process.env.USER,
  process.env.PASSWORD,
  {
    dialect: "postgres",
    host: process.env.HOST,
    port: process.env.PORT || 5432,
    // logging: false,
  }
);

console.log(process.env.DATABASE, "erer");

export default sequelize;
