export default function SearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-md mx-auto px-4 mb-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search products by name..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-5 pr-12 py-3 rounded-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-gray-700 shadow-sm"
        />
        <span className="absolute right-4 top-3.5 text-gray-400">🔍</span>
      </div>
    </div>
  );
}
