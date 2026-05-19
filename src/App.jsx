import { useState, useEffect, useMemo } from "react";
import ProductList from "./Components/ProductList";
import SearchBar from "./Components/SearchBar";
import FilterTabs from "./Components/FilterTabs";
import LoadingSpinner from "./Components/LoadingSpinner";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Failed to fetch data from API");
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
        <div className="text-red-500 text-5xl mb-2">⚠️</div>
        <p className="text-lg font-semibold text-gray-800">
          Something went wrong
        </p>
        <p className="text-gray-500 text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-50 text-gray-900 antialiased"
      style={{ direction: "ltr" }}
    >
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-6 mb-8 text-center shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          ✨ Catalog Discovery App
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Explore our latest products and collections
        </p>
      </header>

      <main className="pb-16">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <FilterTabs
          activeCategory={selectedCategory}
          setActiveCategory={setSelectedCategory}
        />

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-lg font-bold text-gray-700">No results found</p>
            <p className="text-gray-500 text-sm mt-1">
              We couldn't find any products matching "{searchQuery}"
            </p>
          </div>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </main>
    </div>
  );
}
