const express = require("express");
const app = express();
const port = 3000;

app.get("/v1/hello", (req, res) => {
  res.json({
    version: "v1",
    message: "Hello from Backend V1",
    request_id: req.headers["x-kong-request-id"] || "n/a"
  });
});

app.get("/v2/hello", (req, res) => {
  res.json({
    version: "v2",
    message: "Hello from Backend V2",
    request_id: req.headers["x-kong-request-id"] || "n/a"
  });
});

app.get("/users", (req, res) => {
  res.json({
    service: "user-service",
    message: "List of users",
  });
});

app.get("/orders", (req, res) => {
  res.json({
    service: "order-service",
    message: "List of orders",
  });
});

app.listen(port, () => {
  console.log(`Hello API running on port ${port}`);
});
