export default function Card({ product }) {
  const { title, price, image, category, rating } = product;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div>
        <div className="w-full h-48 flex items-center justify-center p-2 mb-4 bg-gray-50 rounded-xl overflow-hidden">
          <img
            src={image}
            alt={title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 bg-blue-50 px-2.5 py-1 rounded-md">
          {category}
        </span>

        <h3
          className="text-sm font-bold text-gray-800 mt-3 line-clamp-2 title-hover"
          title={title}
        >
          {title}
        </h3>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
        <span className="text-lg font-extrabold text-green-600">
          ${price.toFixed(2)}
        </span>
        <div className="flex items-center gap-1 text-sm bg-amber-50 text-amber-700 px-2 py-0.5 rounded-lg font-medium">
          <span>⭐</span>
          <span>{rating?.rate || 0}</span>
        </div>
      </div>
    </div>
  );
}
