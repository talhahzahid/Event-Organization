import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const generateAccessToken = (user) => {
    console.log(user , "user")
  if (!user?.id || !user?.email) throw new Error("Invalid user data");

  return jwt.sign(
    {
      id: user?.id,
      email: user?.email,
      role: user?.role || "user",
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "1d" },
  );
};
