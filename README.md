# My Product List

A simple static product list built with React and Vite.

## How to Run

```bash
npm create vite@latest my-product-list -- --template react
cd my-product-list
npm install
npm run dev
```

Open your browser at `http://localhost:5173`.

## Project Structure

```
src/
  App.jsx          # Defines the product data and passes it to ProductList
  ProductList.jsx  # Reusable component that renders the list via props
```

## Features

- Renders a static list of 5 products
- Each product displays a name, description, and price
- Product data lives in `App.jsx` and is passed down as props, keeping `ProductList` reusable
- Uses `map()` with unique `key` props for each item

### Video Demo

https://youtu.be/AYWD6c8FnHU
