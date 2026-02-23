export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="font-bold mt-2">{product.name}</h3>
      <p className="text-green-600 font-semibold">₹ {product.price}</p>

      <button className="mt-3 w-full bg-green-600 text-white py-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}