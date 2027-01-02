import { useState, useRef, useEffect } from 'react';

export function SearchPill() {
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const isInitialMount = useRef(true);

  // Collapse on click-outside when expanded
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (expanded && rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setExpanded(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [expanded]);

  // Escape key collapses
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && expanded) {
        setExpanded(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [expanded]);

  // Focus management on expand/collapse (not on initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (expanded) {
      firstInputRef.current?.focus();
    } else {
      buttonRef.current?.focus();
    }
  }, [expanded]);

  return (
    <div ref={rootRef} className="w-full max-w-sm md:max-w-md lg:max-w-xl mx-auto p-4 border rounded-lg">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-sm font-medium">Search for Bali experiences</label>
        <button
          type="button"
          aria-label={expanded ? 'Collapse search' : 'Expand search'}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="p-1 rounded-md hover:bg-gray-100 md:hidden min-h-[44px]"
          ref={buttonRef}
        >
          {expanded ? '▲' : '▼'}
        </button>
      </div>
      <form
        aria-label="Search"
        onSubmit={(e) => {
          e.preventDefault();
          // Dispatch search values to the page-level filter (tour-filter.js)
          const form = e.currentTarget as HTMLFormElement;
          const detail: { where?: string; when?: string; what?: string; who?: string } = {};
          (['where', 'when', 'what', 'who'] as const).forEach((key) => {
            const element = form.elements.namedItem(key) as
              | HTMLInputElement
              | HTMLSelectElement
              | null;
            detail[key] = element ? element.value.trim() : '';
          });
          window.dispatchEvent(new CustomEvent('search-filters', { detail }));
          // Placeholder consumer: search submission dispatches a CustomEvent but
          // no page-level consumer is wired yet (Sprint 4 tour-filter integration).
          // This is intentional placeholder behavior — no fake results are shown.
          console.log('[BaliGO] Search submitted (placeholder):', detail);
        }}
        className={`${expanded ? 'flex' : 'hidden'} gap-2 md:flex`}
      >
        <input
          type="text"
          name="where"
          placeholder="Where?"
          className="flex-1 min-w-0 border rounded px-3 py-2 min-h-[44px]"
          aria-label="Where"
          ref={firstInputRef}
        />
        <input type="text" name="when" placeholder="When?" className="flex-1 min-w-0 border rounded px-3 py-2 min-h-[44px]" aria-label="When" />
        <select
          name="what"
          className="flex-1 min-w-0 border rounded px-3 py-2 min-h-[44px]"
          aria-label="What"
          defaultValue=""
        >
          <option value="">What?</option>
          <option value="tours-sightseeing">Tours & Sightseeing</option>
          <option value="culture-local-experiences">Culture & Local Experiences</option>
          <option value="activities-adventures">Activities & Adventures</option>
          <option value="food-culinary-experiences">Food & Culinary Experiences</option>
          <option value="workshops-classes">Workshops & Classes</option>
          <option value="retreats-wellness">Retreats & Wellness</option>
          <option value="transfers-private-transport">Transfers & Private Transport</option>
          <option value="in-villa-hotel-services">In-Villa & Hotel Services</option>
        </select>
        <input type="text" name="who" placeholder="Who?" className="flex-1 min-w-0 border rounded px-3 py-2 min-h-[44px]" aria-label="Who" />
        <button type="submit" className="bg-[#C8044C] text-white px-4 py-2 rounded hover:bg-[#A60340] min-h-[44px] min-w-[44px]">Search</button>
      </form>
    </div>
  );
}

export default SearchPill;
