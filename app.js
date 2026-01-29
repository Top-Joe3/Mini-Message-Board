const express = require("express");
const app = express();
const path = require("node:path");

const { miniRouter } = require("./routes/indexRouter");
const { CustomError } = require("./errors/customErrorMiddleWare");
const { customErrorMiddleWare } = require("./errors/customErrorMiddleWare");

// app level settings
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// router
app.use("/", miniRouter);

app.use((req, res, next) => {
  next(new CustomError("Page not found"));
});

// error middleware
app.use(customErrorMiddleWare);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
