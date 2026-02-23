export default function CategorySection() {
  const categories = ["Groceries", "Burgers", "Snacks", "Toothpaste", "Drinks"];

  return (
    <div className="py-10 px-6">
      <h2 className="text-2xl font-bold mb-6">Categories</h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white shadow p-6 text-center rounded-lg hover:shadow-lg cursor-pointer"
          >
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
}