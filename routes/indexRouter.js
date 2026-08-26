const { Router } = require("express");

const indexRouter = Router();

const messages = [
  {
    id:0,
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id:1,
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexRouter.get("/", (req, res) => {
  res.render("index", { messages: messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form");
});


  indexRouter.post("/new", (req, res) => {
    const messageUser = req.body.author;
    const messageText = req.body.message;
  
    messages.push({
      text: messageText,
      user: messageUser,
      added: new Date()
    });
  
    res.redirect("/");
  });

  indexRouter.get("/messages/:id", (req, res) => {
    const message = messages.find(
      (message) => message.id === Number(req.params.id)
    );
  
    res.render("message", { message: message });
  });


module.exports = indexRouter;