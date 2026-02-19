const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running on AWS");
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello Yekda brother" });
});

app.get("/add", (req, res) => {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);

  res.json({
    result: a + b,
  });
});

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
