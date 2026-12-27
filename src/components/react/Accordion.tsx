export function Accordion({ items }: { items: Array<{ title: string; content: string }> }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <details key={i} className="border rounded p-2">
          <summary className="font-medium cursor-pointer">{item.title}</summary>
          <p className="mt-2 text-sm">{item.content}</p>
        </details>
      ))}
    </div>
  );
}
