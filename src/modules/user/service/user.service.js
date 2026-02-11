import { generateAccessToken } from "../../../utils/jwtToken.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const createUserService = async (data) => {
  const user = await User.findOne({
    where: { email: data?.email },
  });
  if (user) {
    const error = new Error("User with this email is already exit");
    error.statuscode = 400;
    throw error;
  }

  let body = {
    name: data?.name,
    email: data?.email,
    password: data?.password,
    role: data?.role,
    orgId: data?.orgId,
  };

  const newUser = await User.create(body);
  return newUser;
};

export const loginUserService = async (data) => {
  const user = User;

  const existingUser = await user.findOne({
    where: { email: data?.email },
  });

  // check email
  if (!existingUser) {
    const error = new Error("Email not found");
    error.statuscode = 400;
    throw error;
  }

  // check password
  const validatePassword = await bcrypt.compare(
    data.password,
    existingUser?.password,
  );
  if (!validatePassword) {
    const error = new Error("Invalid password");
    error.statuscode = 400;
    throw error;
  }

  // generate token from user
  const token = generateAccessToken(existingUser);

  return {
    token,
    user: {
      id: existingUser?.id,
      name: existingUser?.name,
      email: existingUser?.email,
      role: existingUser?.role,
    },
  };
};

// export const logoutUserService = async (data)
