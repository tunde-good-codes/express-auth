const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(404).json({
      success: false,
      message: "access denied. no token provided. login again!",
    });
  }

  try {
    const decodedTokenInfo = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decodedTokenInfo);

    req.userInfo = decodedTokenInfo;
    next();
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "access denied. no token provided. login again!",
    });
  }
};

module.exports = authMiddleware;
