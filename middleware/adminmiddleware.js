const adminMiddleware = (req, res, next) => {
  const isAdmin = req.userInfo.role === "admin";
  if (!isAdmin) {
    return res.status(403).json({
      message: "you are not an admin",
      success: false,
    });
  }

  next();
};


module.exports = adminMiddleware