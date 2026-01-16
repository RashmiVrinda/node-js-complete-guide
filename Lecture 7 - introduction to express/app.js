//external modules
const express = require("express");

app.use("/",(req, res, next) => {
  console.log("came in first middleware", req.url, req.method);
  next();
});

app.use("/submit-details",(req, res, next) => {
  console.log("came in second middleware", req.url, req.method);
  res.send("<p>Welcome to Complete NodeJs series</p>");
});

app.use("/",(req, res, next) => {
  console.log("came in another middleware", req.url, req.method);
   res.send("<p>came from another middleware</p>");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
