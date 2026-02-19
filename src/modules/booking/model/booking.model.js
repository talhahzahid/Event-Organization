import { DataTypes } from "sequelize";
import sequelize from "../../../config/database.js";
import { email } from "zod";

const Booking = sequelize.define(
  "Booking",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    userName: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
    },
    event_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "CONFIRMED", "EXPIRED", "CANCELLED"),
      default: "PENDING",
    },
    bookedTicket: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    paymentIntentId: { type: DataTypes.STRING, unique: true },
    expiresAt: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: "bookings",
    timestamps: true,
  },
);

export default Booking;
