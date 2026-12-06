const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      default: "Фентезі",
    },
    status: {
      type: String,
      enum: ["Прочитано", "Читаю зараз", "У планах"],
      default: "Прочитано",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    quote: {
      type: String,
      default: "",
    },
    review: {
      type: String,
      default: "",
    },
    coverUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;