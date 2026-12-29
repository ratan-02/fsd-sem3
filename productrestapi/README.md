# Product REST API

Simple Express API that stores products in `products.json`, with a small React page (`index.html`) to add and delete them.

## Setup

```bash
npm install
npm start
```

Open http://localhost:5000 in the browser.

## Endpoints

| Method | URL | Body | Description |
|--------|-----|------|-------------|
| GET | `/api/products` | - | List all products |
| POST | `/api/products` | `{ "name", "price", "category" }` | Add a product. Returns 400 if a field is missing |
| DELETE | `/api/products/:id` | - | Delete a product. Returns 404 if the id does not exist |
