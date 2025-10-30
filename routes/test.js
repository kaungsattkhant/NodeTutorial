var express = require("express");
var router = express.Router();
var todos = require("../Dummy/todos");
router.get("/", (req, res) => {
  res.send("Test get /");
});
router.get("/:testID", (req, res) => {
    const testId=req.params.testID;
    console.log('Request Id is '+testId);
  res.send("Request Params "+testId);
});
module.exports = router;
