import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/engineering_exports_banner.webp';

import galleryCncLaser from '../assets/images/engineering_gallery_cnc_laser.webp';
import galleryStructuralYard from '../assets/images/engineering_gallery_structural_yard.webp';
import galleryCopperSheets from '../assets/images/engineering_gallery_copper_sheets.webp';
import galleryQualityTestingLab from '../assets/images/medical_gallery_quality_testing_lab.webp';

const ENGINEERING_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of engineering materials are available in India?',
    paragraphs: [
      'India offers a wide range of engineering materials, including copper products, aluminium products, steel materials, stainless steel, metal sheets, rods, pipes, tubes, industrial alloys, metal components and engineering raw materials. These materials are widely used in manufacturing, construction, automotive, electrical and industrial applications.',
    ],
  },
  {
    question: '2. Which are the major engineering materials manufactured in India?',
    paragraphs: [
      'India is a major producer and supplier of various engineering materials, including copper cathodes, copper wire rods, copper pipes, copper sheets, aluminium ingots, aluminium sheets, stainless steel products, iron and steel products, metal alloys and industrial components. These materials serve various domestic and international industries.',
    ],
  },
  {
    question: '3. What are the major applications of engineering materials?',
    paragraphs: [
      'Engineering materials are widely used in construction, automotive manufacturing, electrical engineering, power generation, infrastructure, machinery manufacturing, oil and gas, industrial equipment and various engineering applications. They provide essential raw materials for manufacturing and industrial development.',
    ],
  },
  {
    question: '4. Does India export engineering materials to international markets?',
    paragraphs: [
      'Yes. India exports a wide range of engineering materials and metal products to international markets, including the Middle East, Africa, Europe, Asia and North America. Indian suppliers and exporters serve global industries through competitive sourcing, manufacturing capabilities and international trade networks.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing engineering materials?',
    paragraphs: [
      'International buyers should consider material specifications, chemical composition, grade, dimensions, quality standards, certifications, manufacturing origin, pricing, packaging and shipping requirements. Buyers should also verify technical specifications and inspection requirements before confirming an order.',
    ],
  },
  {
    question: '6. Which engineering materials have strong demand in international markets?',
    paragraphs: [
      'Copper cathodes, copper wire rods, copper pipes, copper sheets, aluminium products, stainless steel, iron and steel products, metal alloys and industrial raw materials are widely traded in international markets. Demand depends on industrial development, infrastructure projects, manufacturing requirements and market conditions.',
    ],
  },
  {
    question: '7. What are the future opportunities in the engineering materials sector?',
    paragraphs: [
      'The engineering materials sector offers significant opportunities through infrastructure development, renewable energy projects, electric vehicle manufacturing, electrical equipment production, industrial automation and advanced manufacturing. Growing global demand for copper, aluminium, steel and other industrial metals creates opportunities for international sourcing, bulk trading and export partnerships.',
    ],
  },
];

const ENGINEERING_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Steel & Iron Materials',
    image: 'https://live.staticflickr.com/8473/8110262611_1e57f5d252_b.jpg',
    items: ['Stainless Steel Sheets', 'Mild Steel Sheets', 'Steel Plates', 'Steel Coils', 'Iron Rods', 'Steel Bars', 'MS Pipes', 'GI Pipes', 'Steel Tubes'],
  },
  {
    title: 'Aluminium Materials',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=640&q=75',
    items: ['Aluminium Sheets', 'Aluminium Coils', 'Aluminium Plates', 'Aluminium Rods', 'Aluminium Pipes', 'Aluminium Profiles', 'Aluminium Extrusions'],
  },
  {
    title: 'Copper & Brass Materials',
    image: 'https://images.unsplash.com/photo-1620203853151-496c7228306c?auto=format&fit=crop&w=640&q=75',
    items: ['Copper Sheets', 'Copper Rods', 'Copper Pipes', 'Copper Wires', 'Brass Sheets', 'Brass Rods', 'Brass Fittings'],
  },
  {
    title: 'Industrial Metal Products',
    image: 'https://images.unsplash.com/photo-1586527155314-1d25428324ff?auto=format&fit=crop&w=640&q=75',
    items: ['Metal Flanges', 'Industrial Valves', 'Metal Fittings', 'Fasteners', 'Nuts & Bolts', 'Metal Clamps', 'Metal Connectors'],
  },
  {
    title: 'Engineering Components',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=640&q=75',
    items: ['Bearings', 'Gearboxes', 'Shafts', 'Gears', 'Couplings', 'Bushes', 'Pulleys', 'Sprockets'],
  },
  {
    title: 'Construction Engineering Materials',
    image: 'https://live.staticflickr.com/3591/3525054487_a0a3a02d1f_b.jpg',
    items: ['TMT Steel Bars', 'Structural Steel', 'Steel Channels', 'Steel Angles', 'Steel Beams', 'Metal Roofing Sheets', 'Wire Mesh'],
  },
  {
    title: 'Electrical Engineering Materials',
    image: 'https://live.staticflickr.com/5144/5685550036_5310c6b308_b.jpg',
    items: ['Copper Cables', 'Aluminium Cables', 'Electrical Wires', 'Cable Trays', 'Switchgear Components', 'Electrical Connectors', 'Insulation Materials'],
  },
  {
    title: 'Welding & Fabrication Materials',
    image: 'https://images.unsplash.com/photo-1581626221838-9715c0e06049?auto=format&fit=crop&w=640&q=75',
    items: ['Welding Electrodes', 'Welding Wires', 'Welding Rods', 'Metal Sheets', 'Fabricated Steel Structures', 'Cutting Discs', 'Grinding Discs'],
  },
  {
    title: 'Industrial Rubber & Plastic Materials',
    image: 'https://images.unsplash.com/photo-1793340626465-6757ef7852de?auto=format&fit=crop&w=640&q=75',
    items: ['Industrial Rubber Sheets', 'PVC Pipes', 'HDPE Pipes', 'Plastic Sheets', 'Nylon Rods', 'Rubber Gaskets', 'Industrial Seals'],
  },
  {
    title: 'Industrial Hardware & Tools',
    image: 'https://images.unsplash.com/photo-1620388640785-892616248ec8?auto=format&fit=crop&w=640&q=75',
    items: ['Hand Tools', 'Power Tools', 'Cutting Tools', 'Drill Bits', 'Measuring Instruments', 'Industrial Hardware', 'Workshop Accessories'],
  },
  {
    title: 'Mechanical Engineering Materials',
    image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=640&q=75',
    items: ['Hydraulic Pipes', 'Pneumatic Fittings', 'Hydraulic Hoses', 'Springs', 'Mechanical Seals', 'Industrial Chains', 'Transmission Components'],
  },
  {
    title: 'Foundry & Casting Materials',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=640&q=75',
    items: ['Cast Iron Products', 'Steel Castings', 'Aluminium Castings', 'Metal Moulds', 'Forged Components', 'Precision Machined Parts'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryCncLaser, caption: 'Precision CNC Laser Cutting & Machined Components' },
  { src: galleryStructuralYard, caption: 'Structural Steel Beams, Pipes, Fasteners & Brass Fittings' },
  { src: galleryCopperSheets, caption: 'Copper Wire Coils, Aluminium Sheets & Alloy Rods' },
  { src: galleryQualityTestingLab, caption: 'Metallurgical Tensile & Alloy Quality Testing Laboratory' },
];

export const EngineeringMaterialsPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Engineering Materials & Industrial Metallurgy"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Engineering Materials Exports — High-Quality Engineering Materials for Global Industries"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Engineering Materials"
          items={ENGINEERING_FAQS}
        />
      }
      categories={ENGINEERING_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Structural Steel, Copper Coils, Aluminium Sheets, Precision Pipe Fittings & CNC Machining"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
