const router = require("express").Router();

router.post("/register", (req, res) => {
  res.json({
    message: "Register route working"
  });
});

router.post("/login", (req, res) => {
  res.json({
    message: "Login route working"
  });
});

module.exports = router;
