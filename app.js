const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("views", "./views");
app.set("view engine", "ejs");

const indexRouter = require("./routes/indexRouter");

app.use("/", indexRouter);


const PORT = 3001;

app.listen(PORT, () => {
  console.log(`My first Express app - listening on port ${PORT}!`);
});
