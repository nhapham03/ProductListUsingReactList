import ProductList from "./ProductList";

const products = [
  {
    id: 1,
    name: "Laptop",
    description: "High-performance laptop for professionals.",
    price: 1200,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with long battery life.",
    price: 25,
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    description: "Tactile mechanical keyboard with RGB lighting.",
    price: 85,
  },
  {
    id: 4,
    name: "Monitor",
    description: "27-inch 4K display with wide color gamut.",
    price: 400,
  },
  {
    id: 5,
    name: "Webcam",
    description: "1080p HD webcam for video conferencing.",
    price: 60,
  },
];

function App() {
  return <ProductList products={products} />;
}

export default App;
