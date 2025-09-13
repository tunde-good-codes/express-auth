const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const registerUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const existingUserData = await User.findOne({
      $or: [{ username: username }, { email: email }],
    });

    if (existingUserData) {
      return res.status(404).json({
        success: false,
        message:
          "user already exist with this username or email. please try with a different username or email",
      });
    }

    //hash password

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newlyCreatedUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await newlyCreatedUser.save();

    if (newlyCreatedUser) {
      res.status(201).json({
        success: true,
        message: "sign-up successful",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "failed to register user",
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occurred " + e + " please check and try again",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found with this username",
      });
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched) {
      return res.status(404).json({
        success: false,
        message: "password mismatched or incorrect for this user",
      });
    }

    const accessToken = jwt.sign(
      {
        userId: user?._id,
        username: user?.username,
        role: user?.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2days" }
    );

    res.status(200).json({
      success: true,
      message: "successful login",
      accessToken,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occurred " + e + " please check and try again",
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.userInfo.userId;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "no user found!",
      });
    }

    // check if old password id correct

    const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordCorrect) {
      return res.status(404).json({
        success: false,
        message: "old password entered is incorrect. try again",
      });
    }

    // hash the password

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "password changed",
    });
  } catch (error) {
    console.error("Password change error:", error);

    // More specific error handling
    if (error.message.includes("Illegal arguments")) {
      return res.status(400).json({
        success: false,
        message: "Invalid password format",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  changePassword,
};
