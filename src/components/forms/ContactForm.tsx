import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/companyInfo';
import { PRODUCT_CATEGORIES } from '../../constants/productsData';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const WEBSITE_PRODUCT_GROUPS: { group: string; items: string[] }[] = [
  {
    group: 'Auto Mobile',
    items: [
      'Heavy Commercial Cargo Trucks & Tippers',
      'High-Speed Electric Scooters & E-Motorcycles',
      'Passenger & Freight Cargo E-Rickshaws',
      'OEM Auto Spare Parts & Engine Components',
      'Agricultural Tractors & Farm Implements',
      'Industrial & EV Automotive Batteries',
    ],
  },
  {
    group: 'Industrial Equipment',
    items: [
      'High-Voltage Power & Distribution Transformers',
      'Precision CNC Lathes & Milling Machinery',
      'Heavy-Duty Centrifugal & Submersible Pumps',
      'Commercial Solar PV Modules & Inverters',
      'High-Pressure Industrial Valves & Flanges',
      'Industrial Safety Equipment & PPE Gear',
    ],
  },
  {
    group: 'Medical Materials',
    items: [
      'Precision Surgical Instruments & Stainless Steel Tools',
      'Medical Grade Powder-Free Nitrile Examination Gloves',
      'Advanced Hydrocolloid & Alginate Wound Dressings',
      'Biocompatible Titanium Orthopedic Implants & Bone Plates',
      'High-Purity Silicon & PVC Medical Grade Tubing',
      'Impermeable Isolation Gowns & Medical PPE Coveralls',
    ],
  },
  {
    group: 'Engineering Materials',
    items: [
      'High-Strength Structural Alloy Steels & Billets',
      'Aerospace Grade Carbon Fiber Prepreg Sheets',
      'High-Conductivity Beryllium Copper Rods & Strip',
      'Specialty PEEK & PTFE Engineering Polymer Stock Shapes',
      'Industrial Zirconia (ZrO2) & Alumina Oxide Ceramics',
      '7075-T6 Aerospace Aluminum Plates & Extrusions',
    ],
  },
  {
    group: 'Gaming',
    items: [
      'Mechanical RGB Gaming Keyboards',
      'Ultra-Lightweight Wireless Gaming Mouse',
      '7.1 Surround Sound Gaming Headsets',
      'Ergonomic Racing-Style Gaming Chairs',
      '240Hz Curved QD-OLED Gaming Monitors',
      'Next-Gen Ultra HD Gaming Consoles',
      'Pro Wireless Gaming Controllers',
      'PC Gaming Accessories & Cooling Kits',
      'All-In-One Wireless VR Headsets',
      'Gaming Desk Accessories & Cable Organizers',
    ],
  },
  {
    group: 'Home & Commercial Interiors',
    items: [
      'Designer Blackout & Sheer Curtains',
      'Premium Velvet & Chenille Sofa Upholstery Fabrics',
      'Hand-Embroidered Velvet & Silk Cushion Covers',
      'Hand-Tufted Wool & Silk Area Carpets & Rugs',
      'Luxury Textured Non-Woven & Metallic Wallpapers',
      'Artisanal Brass & Carved Wooden Wall Decor',
      'Hand-Blown Glass & Brass Pendant Lighting Fixtures',
      'Bespoke Teak & Marble Living Room Furniture',
      'Hand-Carved Gold Leaf Accent Decorative Mirrors',
      'Luxury Ceramic Vases, Brass Artifacts & Home Décor Accessories',
    ],
  },
  {
    group: 'Fabrics',
    items: [
      'Cotton Fabric',
      'Banarasi Silk Fabric',
      'Chanderi Fabric',
      'Silk Fabric',
      'Linen Fabric',
      'Rayon Fabric',
      'Khadi Fabric',
      'Kalamkari Fabric',
      'Polyester Fabric',
      'Denim Fabric',
      'Velvet Fabric',
      'Wool Fabric',
      'Viscose Fabric',
    ],
  },
  {
    group: 'Hand Crafts',
    items: [
      'Wooden Handicrafts',
      'Brass & Metal Crafts',
      'Terracotta Items',
      'Bamboo Products',
      'Handmade Jewelry',
      'Decorative Lamps',
      'Wall Hangings',
      'Clay Pots',
      'Gift Items',
    ],
  },
  {
    group: 'Herbal Cosmetics',
    items: [
      'Herbal Soaps',
      'Organic Herbal Shampoo',
      'Hair Oil & Pure Virgin Coconut Oil',
      'Herbal Hair Conditioner',
      'Herbal Deep Cleansing Face Wash',
      'Pure Neem Purifying Face Wash',
      'Herbal Radiant Face Cream',
      'Pure Organic Aloe Vera Gel',
      'Pure Steam-Distilled Essential Oils',
      'Herbal Nourishing Shampoo',
      'Pure Steam-Distilled Rose Water',
      'Multani Mitti Herbal Face Pack',
      'Natural Herbal Exfoliating Scrub',
      'Herbal Mineral Sunscreen',
      'Herbal Honey Lip Balm',
      'Herbal Botanical Body Lotion',
    ],
  },
  {
    group: 'Dry Fruits',
    items: [
      'Almond (Badam)',
      'Cashew (Kaju)',
      'Walnut',
      'Salted Pista',
      'Normal Pista',
      'Kishmish (Raisins)',
      'Dates (Khajur)',
      'Figs (Anjeer)',
      'Pumpkin Seeds',
    ],
  },
  {
    group: 'Seafood',
    items: [
      'Prawns',
      'Crabs',
      'Lobster',
      'Tuna',
      'Salmon',
      'Mackerel',
      'Sardine',
      'Pomfret',
      'Rohu',
      'Catla',
      'Hilsa',
      'Farm Fresh Poultry Eggs',
    ],
  },
  {
    group: 'Honey',
    items: ['Organic Honey'],
  },
  {
    group: 'Millets',
    items: [
      'Foxtail Millet (Korra)',
      'Finger Millet (Ragi)',
      'Pearl Millet (Bajra)',
      'Kodo Millet (Arikelu)',
      'Little Millet (Samalu)',
      'Barnyard Millet (Oodalu)',
      'Proso Millet (Varigalu)',
      'Sorghum (Jowar)',
    ],
  },
  {
    group: 'Sweets & Snacks',
    items: [
      'Ippa Puvvu Laddu (Mahua Flower Laddu)',
      'Motichoor Laddu',
      'Kaju Katli',
      'Badusha',
      'Mysore Pak',
      'Mixture',
      'Karam Boondi',
      'Murukulu',
      'Ribbon Pakoda',
      'Mahua Cookies',
    ],
  },
  {
    group: 'Pickles',
    items: [
      'Mango Pickle',
      'Tomato Pickle',
      'Gongura Pickle',
      'Amla Pickle',
      'Lemon Pickle',
      'Red Chilli Pickle',
      'Red Chilli Gongura Pickle',
    ],
  },
  {
    group: 'Powders & Spices',
    items: [
      'Nalla Karam Powder',
      'Tea Powder',
      'Turmeric Powder',
      'Toor Dal Karam (Kandi Podi)',
      'Sambar Powder',
      'Rasam Powder',
      'Kura Karam',
      'Red Chillies',
      'Turmeric',
      'Black Pepper',
      'Cloves',
      'Green Cardamom',
      'Cinnamon',
      'Cumin Seeds',
      'Coriander Seeds',
      'Red Chilli Powder',
    ],
  },
  {
    group: 'Jute Bags',
    items: [
      'Eco Jute Tote & Shopping Bags',
      'Jute Water Bottle & Jug Bags',
      'Insulated Jute Lunch & Food Carrier Bags',
    ],
  },
];

export const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    productCategory: PRODUCT_CATEGORIES[0]?.title || 'Auto Mobile',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (db) {
      try {
        await addDoc(collection(db, 'contact_inquiries'), {
          ...formData,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('Error saving inquiry to database:', err);
      }
    }

    const emailSubject = `Query from ${formData.fullName}`;
    const messageBody = `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProduct Category: ${formData.productCategory}\n\nQuery / Message:\n${formData.message}`;

    window.location.href = `mailto:${COMPANY_INFO.contacts.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(messageBody)}`;

    if (COMPANY_INFO.contacts.whatsapp && COMPANY_INFO.contacts.whatsapp.length > 0) {
      const whatsappNum = COMPANY_INFO.contacts.whatsapp[0].replace(/[^0-9]/g, '');
      window.open(
        `https://wa.me/${whatsappNum}?text=${encodeURIComponent(emailSubject + '\n\n' + messageBody)}`,
        '_blank'
      );
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold font-serif text-emerald-900">
          Message Sent Successfully!
        </h3>
        <p className="text-xs text-emerald-700 leading-relaxed max-w-md mx-auto">
          Thank you, <strong>{formData.fullName}</strong>. Your email client and WhatsApp have been opened to send your message directly to us. We will get back to you as soon as possible.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              productCategory: PRODUCT_CATEGORIES[0]?.title || 'Auto Mobile',
              message: '',
            });
          }}
          className="bg-[#0D3B66] text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-[#0077B6] transition-colors cursor-pointer"
        >
          Send Another Query
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-4"
    >
      <div className="border-b border-slate-100 pb-3 mb-2">
        <h3 className="text-xl font-bold font-serif text-[#0D3B66]">
          Send Your Queries
        </h3>
        <p className="text-xs text-slate-500">
          Have a question or request? Fill out the details below to reach us directly via Email and WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g., Alexander Wright"
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0D3B66] focus:ring-1 focus:ring-[#0D3B66] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., alex@globaltrade.com"
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0D3B66] focus:ring-1 focus:ring-[#0D3B66] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Phone / WhatsApp Number <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g., +1 (555) 019-2834"
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0D3B66] focus:ring-1 focus:ring-[#0D3B66] transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Product Category of Interest
        </label>
        <select
          name="productCategory"
          value={formData.productCategory}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0D3B66] focus:ring-1 focus:ring-[#0D3B66] bg-white transition-colors"
        >
          {WEBSITE_PRODUCT_GROUPS.map(({ group, items }) => (
            <optgroup key={group} label={group}>
              <option value={group}>All {group} Products</option>
              {items.map((item) => (
                <option key={`${group}-${item}`} value={`${group} - ${item}`}>
                  {item}
                </option>
              ))}
            </optgroup>
          ))}
          <option value="Other Custom Commodities">Other Custom Commodities</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Inquiry Message & Specifications <span className="text-rose-500">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Please describe required quantities, port of delivery, packaging specifications, or target delivery timeline..."
          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0D3B66] focus:ring-1 focus:ring-[#0D3B66] transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#0D3B66] hover:bg-[#0077B6] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <span>Processing Submission...</span>
        ) : (
          <>
            <Send className="w-4 h-4 text-[#D4AF37]" />
            <span>Submit</span>
          </>
        )}
      </button>
    </form>
  );
};
