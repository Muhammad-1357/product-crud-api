# Product CRUD API

A simple REST API built with Express.js. It supports creating, reading, updating, and deleting products using in-memory storage.

## Requirements

- Node.js (version 18 or later recommended)
- npm

## Installation

1. Extract or clone this project.
2. Open a terminal in the `product-crud-api` folder.
3. Install dependencies:

```bash
npm install
```

## Run the API

Start normally:

```bash
npm start
```

Or start in development mode:

```bash
npm run dev
```

The server runs at `http://localhost:3000` by default.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/products` | Create a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Example request body

Use this JSON body when creating a product:

```json
{
  "name": "Wireless Mouse",
  "description": "A comfortable wireless computer mouse",
  "price": 7500
}
```

For an update, send one or more of the same fields.

## Notes

- Product IDs are generated automatically using UUIDs.
- Products are stored in a JavaScript array in memory.
- Products are cleared when the server restarts. This is expected because the assignment specifically requires in-memory storage.
- The API returns JSON responses and uses appropriate HTTP status codes, including `201`, `200`, `400`, `404`, and `500`.
