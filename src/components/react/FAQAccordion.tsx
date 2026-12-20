export function FAQAccordion({ faq }: { faq: { question: string; answer: string }[] }) {
  return (
    <dl className="space-y-4">
      {faq.map((item, idx) => (
        <div key={idx} className="accordion">
          <dt className="cursor-pointer text-sm font-medium hover:underline">
            {item.question}
          </dt>
          <dd className="mt-2 text-sm text-gray-600">
            <p>{item.answer}</p>
          </dd>
        </div>
      ))}
    </dl>
  )
}
