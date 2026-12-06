const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Book = require("./models/bookModel");

const app = express();
const PORT = process.env.PORT || 3000;

const db = process.env.MONGO_URL || "mongodb+srv://MykulykValentuna:Mik_8_lik13_@cluster0.igu05sa.mongodb.net/book-journal?retryWrites=true&w=majority";

mongoose
  .connect(db)
  .then(() => console.log("Connected to MongoDB..."))
  .catch((error) => console.log("DB Connection Error:", error));

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

const createPath = (page) => path.join(__dirname, "views", `${page}.ejs`);

app.get("/", (req, res) => {
  Book.find()
    .sort({ createdAt: -1 })
    .limit(3)
    .then((books) => res.render(createPath("index"), { title: "Головна", books }))
    .catch((error) => {
      console.log("Error loading home page:", error);
      res.render(createPath("index"), { title: "Головна", books: [] });
    });
});

app.get("/books", (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};

  Book.find(filter)
    .sort({ createdAt: -1 })
    .then((books) =>
      res.render(createPath("books"), {
        title: "Моя бібліотека",
        books,
        currentStatus: status || "Усі",
      })
    )
    .catch((error) => {
      console.log("Finding error:", error);
      res.status(500).send("Помилка отримання книг із бази даних");
    });
});

app.get("/add-book", (req, res) => {
  res.render(createPath("add-book"), { title: "Додати книгу" });
});

app.post("/add-book", (req, res) => {
  const { title, author, genre, status, rating, quote, review, coverUrl } = req.body;
  const book = new Book({
    title,
    author,
    genre,
    status,
    rating: Number(rating) || 5,
    quote,
    review,
    coverUrl,
  });

  book
    .save()
    .then(() => res.redirect("/books"))
    .catch((error) => {
      console.log("Saving error:", error);
      res.status(500).send("Помилка збереження книги");
    });
});

app.get("/books/:id", (req, res) => {
  Book.findById(req.params.id)
    .then((book) => {
      if (!book) return res.status(404).send("Книгу не знайдено");
      res.render(createPath("book"), { title: book.title, book });
    })
    .catch((error) => {
      console.log("Error finding book:", error);
      res.status(404).send("Книгу не знайдено");
    });
});

app.post("/books/:id/delete", (req, res) => {
  Book.findByIdAndDelete(req.params.id)
    .then(() => res.redirect("/books"))
    .catch((error) => {
      console.log("Delete error:", error);
      res.status(500).send("Помилка видалення книги");
    });
});

app.use((req, res) => {
  res.status(404).send("<h1>404 — Сторінку не знайдено</h1><a href='/'>На головну</a>");
});

app.listen(PORT, () => {
  console.log(`Server has been started on PORT ${PORT}...`);
});