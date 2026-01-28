import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


const posts = [];

app.get("/", (req, res) => {
  res.render("index", { title: "Home Page", posts });
});

app.post("/add", (req, res) => {
  const postText = req.body.post;

  if (postText && postText.trim() !== "") {
    posts.push(postText.trim());
  }

  res.redirect("/");
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Page" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Page" });
});


app.post("/submit", (req, res) => {
  const name = req.body.name;
  res.render("result", { name });
});

app.post("/delete", (req, res) => {
  const id = Number(req.body.id);

  if (!Number.isNaN(id) && id >= 0 && id < posts.length) {
    posts.splice(id, 1);
  }

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
