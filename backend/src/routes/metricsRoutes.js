const router = require("express").Router();

const {
  getSystemMetrics
} = require("../controllers/metricsController");

router.get("/", getSystemMetrics);

module.exports = router;
