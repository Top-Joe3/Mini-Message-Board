const { Router } = require("express");
const miniRouter = Router();
const { CustomError } = require("../errors/customErrorMiddleWare");
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

miniRouter.get("/", (req, res) => {
  const formattedMessages = messages.map((msg) => ({
    ...msg,
    added: msg.added.toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  }));
  res.render("index", { messages: formattedMessages });
});
miniRouter.get("/new", (req, res) => {
  res.render("form");
});
miniRouter.post("/new", (req, res) => {
  messages.push({
    text: req.body.text,
    user: req.body.username,
    added: new Date(),
  });
  res.redirect("/");
});
miniRouter.get("/message/:index", (req, res) => {
  const index = Number(req.params.index);
  const message = messages[index];
  const formattedMessage = {
    ...message,
    added: message.added.toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };
  res.render("details", { formattedMessage });
});

module.exports = { miniRouter };
