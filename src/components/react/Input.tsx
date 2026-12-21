export function Input({ label, placeholder, className = '' }: { label?: string; placeholder?: string; className?: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input 
        type="text" 
        placeholder={placeholder} 
        className={`flex-1 border border-[#D4D4D4] rounded px-3 py-2 focus-visible:ring-2 focus-visible:ring-[#FA055F] focus-visible:border-transparent ${className}`}
      />
    </div>
  );
}