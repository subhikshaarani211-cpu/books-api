# Books API

A small REST API built with Node.js and Express for Task 02 (REST API with Express) of the UpStartInterns Full Stack Development internship.

It supports the four standard operations (GET, POST, PUT, DELETE) over one resource, **books**. Requests and responses are JSON.

## How to run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone <this-repo-url>
cd books-api
npm install
npm start
```

The server starts at `http://localhost:3000`. To use another port, run `PORT=4000 npm start`.

## Routes

| Method | Route | What it does | Success | Errors |
|--------|-------|--------------|---------|--------|
| GET | `/books` | List all books | 200 | |
| GET | `/books/:id` | Get one book | 200 | 404 if missing |
| POST | `/books` | Create a book | 201 | 400 if the body is invalid |
| PUT | `/books/:id` | Replace a book's fields | 200 | 404 if missing, 400 if invalid |
| DELETE | `/books/:id` | Delete a book | 204 (no body) | 404 if missing |

A book looks like this:

```json
{ "id": 3, "title": "Godaan", "author": "Premchand", "year": 1936 }
```

`title` and `author` must be non-empty strings, and `year` must be a whole number. The server assigns `id`.

## Try it with curl

```bash
# List all books
curl http://localhost:3000/books

# Get one book
curl http://localhost:3000/books/1

# Create a book
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Godaan","author":"Premchand","year":1936}'

# Update a book
curl -X PUT http://localhost:3000/books/3 \
  -H "Content-Type: application/json" \
  -d '{"title":"Godaan","author":"Munshi Premchand","year":1936}'

# Delete a book
curl -X DELETE http://localhost:3000/books/3

# A missing book returns 404
curl -i http://localhost:3000/books/99
```

You can send the same requests from Postman. Set the body type to raw JSON.

## Decisions I made

- **In-memory storage.** Books live in an array, so the data resets when the server restarts. The brief asks for the four operations, not a database, so I kept it simple.
- **Status codes.** 201 for a created record, 204 for a successful delete, 400 for invalid input or malformed JSON, and 404 when a book (or route) does not exist.
- **Validation.** POST and PUT check the body and return a clear JSON error message instead of crashing.
- **PUT replaces the whole record.** The client sends title, author and year, which is how PUT is usually defined.
- **JSON errors everywhere.** Unknown routes and server errors also answer in JSON, never an HTML page.

## Files

- `server.js`: the whole API
- `package.json`: dependencies and the `npm start` script
- `README.md`: this file
