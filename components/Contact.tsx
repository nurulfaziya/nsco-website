// pages/contact.tsx
'use client';

import { useState, useRef } from 'react';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setStatus(result.message);
    if (res.ok) form.reset();
  };

  return (
    <div id="contact" className="min-h-screen pt-50 bg-gray-100">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow-md overflow-hidden">

        {/* Left: Contact Form */}
        <div className="p-8">
          <h2 className="text-3xl mb-6 text-gray-800">Contact Us</h2>
          <form className="space-y-4">
            <input type="text" name="name" placeholder="Your Name" required className="w-full p-3 border border-gray-300 rounded" />
            <input type="email" name="email" placeholder="Email Address" required className="w-full p-3 border border-gray-300 rounded" />
            <input type="tel" name="phone" placeholder="Phone Number" className="w-full p-3 border border-gray-300 rounded" />
            <input type="text" name="organization" placeholder="Organization" className="w-full p-3 border border-gray-300 rounded" />
            <textarea name="message" rows={5} placeholder="Your Message" required className="w-full p-3 border border-gray-300 rounded"></textarea>

            <button type="submit" className="secondary-bg text-white px-6 py-3 rounded transition cursor-pointer">
              Send Message
            </button>
          </form>
          {status && <p className="mt-4 text-sm text-green-700">{status}</p>}
        </div>

        {/* Right: Image */}
        <div className="w-full h-full">
          <img
            src="/img/contact.png"
            alt="Contact Us"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
