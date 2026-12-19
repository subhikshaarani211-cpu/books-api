// Books API: GET, POST, PUT and DELETE over one resource, JSON in and JSON out.
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies
app.use(express.json());

// In-memory data store (resets when the server restarts)
let books = [
  { id: 1, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", year: 1999 },
  { id: 2, title: "Malgudi Days", author: "R. K. Narayan", year: 1943 },
];
let nextId = 3;

// Check that a request body has the fields a book needs.
// Returns an error message, or null if the body is valid.
function validateBook(body) {
  if (!body || typeof body !== "object") return "Request body must be JSON.";
  if (typeof body.title !== "string" || body.title.trim() === "")
    return "title is required and must be a non-empty string.";
  if (typeof body.author !== "string" || body.author.trim() === "")
    return "author is required and must be a non-empty string.";
  if (!Number.isInteger(body.year))
    return "year is required and must be a whole number.";
  return null;
}

// Find a book by the :id in the URL. Returns undefined if it does not exist.
function findBook(req) {
  const id = Number(req.params.id);
  return books.find((b) => b.id === id);
}

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Books API is running.",
    routes: [
      "GET /books",
      "GET /books/:id",
      "POST /books",
      "PUT /books/:id",
      "DELETE /books/:id",
    ],
  });
});

// READ all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// READ one book
app.get("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });
  res.status(200).json(book);
});

// CREATE a book
app.post("/books", (req, res) => {
  const error = validateBook(req.body);
  if (error) return res.status(400).json({ error });

  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    year: req.body.year,
  };
  books.push(book);
  res.status(201).json(book);
});

// UPDATE a book (replaces its title, author and year)
app.put("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });

  const error = validateBook(req.body);
  if (error) return res.status(400).json({ error });

  book.title = req.body.title.trim();
  book.author = req.body.author.trim();
  book.year = req.body.year;
  res.status(200).json(book);
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });

  books = books.filter((b) => b.id !== book.id);
  res.status(204).send();
});

// Unknown route
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// Error handler (for example, malformed JSON in the request body)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`Books API listening on http://localhost:${PORT}`);
});
