export default function FilterTabs({ activeCategory, setActiveCategory }) {
  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  const formatCategoryName = (cat) => {
    if (cat === "all") return "All";
    if (cat === "jewelery") return "Jewelry";
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8 px-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
            activeCategory === category
              ? "bg-blue-600 text-white shadow-md shadow-blue-200"
              : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
          }`}
        >
          {formatCategoryName(category)}
        </button>
      ))}
    </div>
  );
}
