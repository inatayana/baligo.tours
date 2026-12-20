export function ContactForm() {
  return (
    <form className="space-y-4 max-w-md">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Name
          <span className="text-red-500">*</span>
        </label>
        <input id="name" type="text" name="name" required className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email
          <span className="text-red-500">*</span>
        </label>
        <input id="email" type="email" name="email" required className="w-full border rounded px-3 py-2" />
      </div>
      <button type="submit" className="bg-[#FA055F] text-white px-6 py-3 rounded-md hover:bg-[#C8044C]">
        Send
      </button>
    </form>
  )
}
