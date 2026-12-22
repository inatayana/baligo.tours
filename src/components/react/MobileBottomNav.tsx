export function MobileBottomNav() {
  const showToast = (message: string) => {
    let el = document.getElementById('toast');
    if (!el) {
      const div = document.createElement('div');
      div.id = 'toast';
      div.className = 'fixed top-4 right-4 z-50 flex flex-col items-start gap-1 text-sm text-gray-600';
      div.setAttribute('role', 'alert');
      div.setAttribute('aria-live', 'polite');
      document.body.appendChild(div);
      el = div;
    }
    el.textContent = message;
    el.style.display = 'block';
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 w-full border-t bg-white px-4 py-2 flex justify-around z-50 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href="/"
        aria-label="Discover"
        className="text-xs text-[#FA055F] font-bold flex flex-col items-center gap-1 py-2 px-4"
        style={{ minHeight: "44px" }}
      >
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9-9 9v-6H3v6z"/>
        </svg>
        <span>Discover</span>
      </a>
      <a
        href="/tours"
        aria-label="Explore"
        className="text-xs text-gray-500 flex flex-col items-center gap-1 py-2 px-4"
        style={{ minHeight: "44px" }}
      >
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m5 0v2M4 6h16M6 10v10a2 2 0 002 2h8a2 2 0 002-2V10M10 14h4"/>
        </svg>
        <span>Explore</span>
      </a>
      <button
        type="button"
        aria-disabled="true"
        aria-label="Saved — coming soon — requires account"
        title="This feature requires an account. Coming in a future release."
        tabIndex={0}
        className="text-xs text-gray-400 flex flex-col items-center gap-1 py-2 px-4 cursor-not-allowed"
        style={{ minHeight: "44px" }}
        onClick={() => showToast('This feature requires an account. Coming in a future release.')}
      >
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 3h-5a2 2 0 00-2 2v14a2 2 0 002 2h5a2 2 0 002-2V5a2 2 0 00-2-2zM12 18h3M7 18h3"/>
        </svg>
        <span>Saved</span>
      </button>
      <button
        type="button"
        aria-disabled="true"
        aria-label="Trips — coming soon — requires account"
        title="This feature requires an account. Coming in a future release."
        tabIndex={0}
        className="text-xs text-gray-400 flex flex-col items-center gap-1 py-2 px-4 cursor-not-allowed"
        style={{ minHeight: "44px" }}
        onClick={() => showToast('This feature requires an account. Coming in a future release.')}
      >
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 2v20M2 8h20M5 5h14l-3 5 3 5H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
        </svg>
        <span>Trips</span>
      </button>
      <button
        type="button"
        aria-disabled="true"
        aria-label="Profile — coming soon — requires account"
        title="This feature requires an account. Coming in a future release."
        tabIndex={0}
        className="text-xs text-gray-400 flex flex-col items-center gap-1 py-2 px-4 cursor-not-allowed"
        style={{ minHeight: "44px" }}
        onClick={() => showToast('This feature requires an account. Coming in a future release.')}
      >
        <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z"/>
        </svg>
        <span>Profile</span>
      </button>
    </nav>
  );
}
