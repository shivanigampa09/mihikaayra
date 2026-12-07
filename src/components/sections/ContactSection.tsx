import React from 'react';
import { ContactForm } from '../forms/ContactForm';

export const ContactSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#0077B6] bg-[#0077B6]/10 px-3 py-1 rounded-full inline-block">
            Send a Message
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0D3B66]">
            Contact Mihika Ayra Global Trade Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Reach out directly for commercial inquiries, export sample requests, or custom product quotations.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
};
