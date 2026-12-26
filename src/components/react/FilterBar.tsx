export default function FilterBar({ categories, onSelect }: { categories: string[]; onSelect: (cat: string) => void }) {
  return (
    <nav aria-label="tour filters">
      <ul className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <li key={cat}>
            <button
              type="button"
              onClick={() => onSelect(cat)}
              className="text-sm rounded hover:bg-gray-100 py-2 px-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
