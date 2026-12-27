import { useState } from 'react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const validate = (): boolean => {
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    if (!form) return false;

    const getField = (id: string): HTMLInputElement | HTMLTextAreaElement | null =>
      form.elements.namedItem(id) as HTMLInputElement | HTMLTextAreaElement | null;

    const name = getField('name');
    const email = getField('email');
    const subject = getField('subject');
    const message = getField('message');

    const nextErrors: Record<string, boolean> = {};

    const checkRequired = (
      el: HTMLInputElement | HTMLTextAreaElement | null,
      field: string,
      message: string
    ): boolean => {
      if (!el || !el.value.trim()) {
        nextErrors[field] = true;
        el?.setCustomValidity(message);
        return false;
      }
      el.setCustomValidity('');
      return true;
    };

    let allValid = true;

    if (!checkRequired(name, 'name', 'Name is required.')) allValid = false;

    if (!email || !email.value.trim() || !email.checkValidity()) {
      nextErrors.email = true;
      email?.setCustomValidity('Please enter a valid email address.');
      allValid = false;
    } else {
      email.setCustomValidity('');
    }

    if (!checkRequired(subject, 'subject', 'Subject is required.')) allValid = false;
    if (!checkRequired(message, 'message', 'Message is required.'))
      allValid = false;

    setErrors(nextErrors);
    return allValid;
  };

  const clearError = (field: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    const el = document.getElementById(field) as HTMLInputElement | HTMLTextAreaElement | null;
    el?.setCustomValidity('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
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
    <form id="contact-form" className="space-y-4 max-w-md" onSubmit={handleSubmit}>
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
          className={`w-full border rounded px-3 py-2 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
          aria-required="true"
          aria-describedby="name-error"
          aria-invalid={errors.name}
          onInput={() => clearError('name')}
        />
        <span id="name-error" className={`text-red-500 text-sm mt-1 ${errors.name ? '' : 'hidden'}`} role="alert">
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
          className={`w-full border rounded px-3 py-2 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
          aria-required="true"
          aria-describedby="email-error"
          aria-invalid={errors.email}
          onInput={() => clearError('email')}
        />
        <span id="email-error" className={`text-red-500 text-sm mt-1 ${errors.email ? '' : 'hidden'}`} role="alert">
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
          className={`w-full border rounded px-3 py-2 ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
          aria-required="true"
          aria-describedby="subject-error"
          aria-invalid={errors.subject}
          onInput={() => clearError('subject')}
        />
        <span id="subject-error" className={`text-red-500 text-sm mt-1 ${errors.subject ? '' : 'hidden'}`} role="alert">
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
          className={`w-full border rounded px-3 py-2 ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
          aria-required="true"
          aria-describedby="message-error"
          aria-invalid={errors.message}
          onInput={() => clearError('message')}
        />
        <span id="message-error" className={`text-red-500 text-sm mt-1 ${errors.message ? '' : 'hidden'}`} role="alert">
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
