import { useState } from 'react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Placeholder behavior: no network request, no fake message delivery.
    // This is a pre-launch demo form; no message is actually sent.
  };

  if (submitted) {
    return (
      <div className="max-w-md space-y-4">
        <p className="text-sm text-green-600" role="status">
          Thank you for your inquiry. This is a pre-launch demo — no message
          has been sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm underline text-[#FA055F] hover:text-[#C8044C]"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4 max-w-md" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Name
          <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          className="w-full border rounded px-3 py-2"
          aria-required="true"
        />
        <span id="name-error" className="text-red-500 text-sm mt-1 hidden" role="alert">
          Name is required.
        </span>
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email
          <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="w-full border rounded px-3 py-2"
          aria-required="true"
        />
        <span id="email-error" className="text-red-500 text-sm mt-1 hidden" role="alert">
          Please enter a valid email address.
        </span>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium mb-2">
          Subject
          <span className="text-red-500">*</span>
        </label>
        <input
          id="subject"
          type="text"
          name="subject"
          required
          className="w-full border rounded px-3 py-2"
          aria-required="true"
        />
        <span id="subject-error" className="text-red-500 text-sm mt-1 hidden" role="alert">
          Subject is required.
        </span>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message
          <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full border rounded px-3 py-2"
          aria-required="true"
        />
        <span id="message-error" className="text-red-500 text-sm mt-1 hidden" role="alert">
          Message is required.
        </span>
      </div>
      <button
        type="submit"
        className="bg-[#FA055F] text-white px-6 py-3 rounded-md hover:bg-[#C8044C]"
      >
        Send Inquiry (Demo)
      </button>
      <p className="text-xs text-gray-500 mt-2">
        Pre-launch demo: no message is actually sent.
      </p>
    </form>
  )
}
