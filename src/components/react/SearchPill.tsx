export function SearchPill() {
  return (
    <div aria-label="search pill" className="flex gap-2 py-2 px-4 rounded-full bg-gray-100">
      <button aria-label="toggle search" className="p-2 rounded-md hover:bg-gray-200">
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </button>
      <input type="text" placeholder="Search..." className="flex-1 border rounded px-3 py-1" />
    </div>
  )
}
