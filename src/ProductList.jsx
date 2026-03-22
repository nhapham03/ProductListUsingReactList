function ProductList({ products }) {
  return (
    <div>
      <h1>Product List</h1>
      {products.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
