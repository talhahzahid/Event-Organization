import {
  createUserService,
  loginUserService,
} from "../service/user.service.js";

export const registerUser = async (req, res) => {
  try {
    const result = await createUserService(req.body);
    return res.status(201).json({
      message: "User Created Successfully",
      data: result,
    });
  } catch (error) {
    return res.status(error.statuscode || 500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const result = await loginUserService(req.body);
    res.cookie("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24,
    });
    console.log(result, "result");
    res.status(200).json({
      message: "Login Successfully",
      data: {
        token: result?.token,
        data: result?.user,
      },
    });
  } catch (error) {
    return res.status(error.statuscode || 500).json({
      message: error.message || "Internal Server Error",
    });
  }
};
