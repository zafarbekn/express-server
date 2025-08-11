console.log("Super server");
// import express
const express = require("express");
// create a server
const app = express();
// create a port
const port = 3000;
// create a route
app.get("/", (req, res) => {
  res.send("Hello World");
});
