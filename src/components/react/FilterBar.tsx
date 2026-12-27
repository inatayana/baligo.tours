export default function FilterBar({ categories, onSelect }: { categories: string[]; onSelect: (cat: string) => void }) {
  return (
    <nav aria-label="tour filters">
      <ul className="flex gap-2">
        {categories.map((cat) => (
          <li key={cat}>
            <button onClick={() => onSelect(cat)} className="text-sm rounded hover:bg-gray-100 py-1 px-2">
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
