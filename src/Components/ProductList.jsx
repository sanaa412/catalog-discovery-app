import Card from "./Card";

export default function ProductList({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 max-w-7xl mx-auto">
      {products.map((product) => (
        <Card key={product.id} product={product} />
      ))}
    </div>
  );
}
