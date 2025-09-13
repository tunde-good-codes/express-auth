const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, (req, res) => {

    const {userId, username, role} = req.userInfo;

  res.json({
    message: "homepage launched!",
    data:{
        _id:userId, username, role
    }
  });
});


module.exports = router