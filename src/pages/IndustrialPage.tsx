import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/industrial_exports_banner.webp';
import gallerySteelMill from '../assets/images/industrial_gallery_steel_mill.webp';

const INDUSTRIAL_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of industrial equipment are available in India?',
    paragraphs: [
      'India offers a wide range of industrial equipment, including heavy machinery, construction equipment, manufacturing machinery, material handling systems, power generation equipment, processing machinery and industrial tools. These products serve various industries such as construction, mining, manufacturing, engineering and infrastructure.',
    ],
  },
  {
    question: '2. Which are the major industrial equipment manufacturing companies in India?',
    paragraphs: [
      'India has several established industrial equipment manufacturers, including Larsen & Toubro, Bharat Heavy Electricals Limited (BHEL), Thermax, Kirloskar Group, JCB India, TIL Limited, Caterpillar India and Cummins India. These companies offer machinery and equipment for various industrial applications.',
    ],
  },
  {
    question: '3. What are the major applications of industrial equipment?',
    paragraphs: [
      'Industrial equipment is widely used in manufacturing, construction, mining, agriculture, infrastructure development, power generation, material handling, engineering and processing industries. It helps improve productivity, operational efficiency and large-scale industrial operations.',
    ],
  },
  {
    question: '4. Does India export industrial machinery and equipment to international markets?',
    paragraphs: [
      'Yes. India exports a wide range of industrial machinery, engineering equipment and components to international markets, including the Middle East, Africa, Europe, Asia and North America. Indian manufacturers and exporters serve global buyers through competitive sourcing and international trade networks.',
    ],
  },
  {
    question: '5. What factors should buyers consider when purchasing industrial equipment?',
    paragraphs: [
      'International buyers should consider equipment specifications, technical performance, quality standards, manufacturing origin, pricing, operating capacity, maintenance requirements, spare parts availability, warranty and shipping arrangements before purchasing industrial equipment.',
    ],
  },
  {
    question: '6. Which industries have the highest demand for industrial equipment?',
    paragraphs: [
      'Industrial equipment is in demand across construction, mining, oil and gas, manufacturing, power generation, infrastructure, automotive, agriculture, chemical processing and engineering industries. Growing industrial development and infrastructure investments continue to create global demand.',
    ],
  },
  {
    question: '7. What are the future opportunities in the industrial equipment sector?',
    paragraphs: [
      'The industrial equipment sector offers significant opportunities through automation, smart manufacturing, advanced machinery, robotics, energy-efficient equipment, renewable energy solutions, mining machinery and infrastructure development. Growing international demand also creates opportunities for machinery exports, equipment trading and global business partnerships.',
    ],
  },
];

const INDUSTRIAL_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Industrial Machinery',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=640&q=75',
    items: ['Manufacturing Machines', 'CNC Machines', 'Lathe Machines', 'Milling Machines', 'Drilling Machines', 'Cutting Machines', 'Grinding Machines'],
  },
  {
    title: 'Construction Equipment',
    image: 'https://images.unsplash.com/photo-1783753445514-b09b4017aae3?auto=format&fit=crop&w=640&q=75',
    items: ['Excavators', 'Bulldozers', 'Cranes', 'Forklifts', 'Concrete Mixers', 'Road Rollers', 'Loaders'],
  },
  {
    title: 'Agricultural & Food Processing Equipment',
    image: 'https://images.unsplash.com/photo-1562672852-e392aaad0c17?auto=format&fit=crop&w=640&q=75',
    items: ['Rice Milling Machines', 'Flour Milling Machines', 'Oil Extraction Machines', 'Food Processing Machines', 'Packaging Machines', 'Grain Cleaning Machines'],
  },
  {
    title: 'Electrical & Power Equipment',
    image: 'https://live.staticflickr.com/5144/5685550036_5310c6b308_b.jpg',
    items: ['Industrial Generators', 'Electric Motors', 'Transformers', 'Power Distribution Panels', 'Industrial UPS Systems', 'Control Panels'],
  },
  {
    title: 'Pumps & Compressors',
    image: 'https://images.unsplash.com/photo-1620203853151-496c7228306c?auto=format&fit=crop&w=640&q=75',
    items: ['Water Pumps', 'Industrial Pumps', 'Air Compressors', 'Hydraulic Pumps', 'Vacuum Pumps', 'Submersible Pumps'],
  },
  {
    title: 'Material Handling Equipment',
    image: 'https://images.unsplash.com/photo-1689942007186-099d175dd491?auto=format&fit=crop&w=640&q=75',
    items: ['Forklifts', 'Conveyor Belts', 'Pallet Trucks', 'Hoists', 'Industrial Cranes', 'Lifting Equipment'],
  },
  {
    title: 'Packaging & Filling Equipment',
    image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJsb2dpc3RpY3NfODUyOTM1LWltYWdlLWt5YmRhcjZhLmpwZw.jpg',
    items: ['Automatic Packaging Machines', 'Bottle Filling Machines', 'Sealing Machines', 'Labeling Machines', 'Wrapping Machines', 'Vacuum Packaging Machines'],
  },
  {
    title: 'Welding & Fabrication Equipment',
    image: 'https://images.unsplash.com/photo-1581626221838-9715c0e06049?auto=format&fit=crop&w=640&q=75',
    items: ['Welding Machines', 'Plasma Cutting Machines', 'Laser Cutting Machines', 'Metal Fabrication Machines', 'CNC Cutting Equipment'],
  },
  {
    title: 'Industrial Tools & Components',
    image: 'https://images.unsplash.com/photo-1586527155314-1d25428324ff?auto=format&fit=crop&w=640&q=75',
    items: ['Hydraulic Cylinders', 'Bearings', 'Industrial Valves', 'Gearboxes', 'Industrial Pipes', 'Fasteners', 'Mechanical Components'],
  },
  {
    title: 'Textile & Printing Machinery',
    image: 'https://live.staticflickr.com/7419/27156339590_e66f3748c1.jpg',
    items: ['Textile Machines', 'Sewing Machines', 'Embroidery Machines', 'Printing Machines', 'Fabric Cutting Machines', 'Knitting Machines'],
  },
  {
    title: 'Chemical & Pharmaceutical Equipment',
    image: 'https://images.unsplash.com/photo-1581091007718-0c50d599bfd0?auto=format&fit=crop&w=640&q=75',
    items: ['Industrial Mixers', 'Reactors', 'Storage Tanks', 'Pharmaceutical Processing Machines', 'Laboratory Equipment', 'Industrial Filters'],
  },
  {
    title: 'Mining & Heavy Equipment',
    image: 'https://images.unsplash.com/photo-1793340626465-6757ef7852de?auto=format&fit=crop&w=640&q=75',
    items: ['Mining Machinery', 'Drilling Rigs', 'Stone Crushers', 'Screening Machines', 'Conveyor Systems', 'Earthmoving Equipment'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: gallerySteelMill, caption: 'Automated Steel Rolling Mill & Processing Plant' },
];

export const IndustrialPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Industrial Equipment & Heavy Machinery"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Industrial Equipment Exports — Supplying World-Class Industrial Machinery and Equipment Globally"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Industrial Equipment"
          items={INDUSTRIAL_FAQS}
        />
      }
      categories={INDUSTRIAL_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Automated Industrial Processing & Manufacturing Plants"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
