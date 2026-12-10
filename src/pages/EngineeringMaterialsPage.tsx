import React from 'react';
import { Cpu, Wrench } from 'lucide-react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/engineering_exports_banner.webp';
import aluminum7075Img from '../assets/images/engineering-aluminum-7075.webp';
import carbonFiberImg from '../assets/images/engineering-carbon-fiber.webp';
import berylliumCopperImg from '../assets/images/engineering-beryllium-copper.webp';
import alloySteelsImg from '../assets/images/engineering-alloy-steels.webp';
import zirconiaCeramicsImg from '../assets/images/engineering-zirconia-ceramics.webp';
import peekPtfeImg from '../assets/images/engineering-peek-ptfe.webp';

import galleryCncLaser from '../assets/images/engineering_gallery_cnc_laser.webp';
import galleryStructuralYard from '../assets/images/engineering_gallery_structural_yard.webp';
import galleryCopperSheets from '../assets/images/engineering_gallery_copper_sheets.webp';
import galleryQualityTestingLab from '../assets/images/medical_gallery_quality_testing_lab.webp';

interface EngineeringItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  technicalProperties: string;
}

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Steel & Iron Materials',
    items: ['Stainless Steel Sheets', 'Mild Steel Sheets', 'Steel Plates', 'Steel Coils', 'Iron Rods', 'Steel Bars', 'MS Pipes', 'GI Pipes', 'Steel Tubes'],
  },
  {
    title: 'Aluminium Materials',
    items: ['Aluminium Sheets', 'Aluminium Coils', 'Aluminium Plates', 'Aluminium Rods', 'Aluminium Pipes', 'Aluminium Profiles', 'Aluminium Extrusions'],
  },
  {
    title: 'Copper & Brass Materials',
    items: ['Copper Sheets', 'Copper Rods', 'Copper Pipes', 'Copper Wires', 'Brass Sheets', 'Brass Rods', 'Brass Fittings'],
  },
  {
    title: 'Industrial Metal Products',
    items: ['Metal Flanges', 'Industrial Valves', 'Metal Fittings', 'Fasteners', 'Nuts & Bolts', 'Metal Clamps', 'Metal Connectors'],
  },
  {
    title: 'Engineering Components',
    items: ['Bearings', 'Gearboxes', 'Shafts', 'Gears', 'Couplings', 'Bushes', 'Pulleys', 'Sprockets'],
  },
  {
    title: 'Construction Engineering Materials',
    items: ['TMT Steel Bars', 'Structural Steel', 'Steel Channels', 'Steel Angles', 'Steel Beams', 'Metal Roofing Sheets', 'Wire Mesh'],
  },
  {
    title: 'Electrical Engineering Materials',
    items: ['Copper Cables', 'Aluminium Cables', 'Electrical Wires', 'Cable Trays', 'Switchgear Components', 'Electrical Connectors', 'Insulation Materials'],
  },
  {
    title: 'Welding & Fabrication Materials',
    items: ['Welding Electrodes', 'Welding Wires', 'Welding Rods', 'Metal Sheets', 'Fabricated Steel Structures', 'Cutting Discs', 'Grinding Discs'],
  },
  {
    title: 'Industrial Rubber & Plastic Materials',
    items: ['Industrial Rubber Sheets', 'PVC Pipes', 'HDPE Pipes', 'Plastic Sheets', 'Nylon Rods', 'Rubber Gaskets', 'Industrial Seals'],
  },
  {
    title: 'Industrial Hardware & Tools',
    items: ['Hand Tools', 'Power Tools', 'Cutting Tools', 'Drill Bits', 'Measuring Instruments', 'Industrial Hardware', 'Workshop Accessories'],
  },
  {
    title: 'Mechanical Engineering Materials',
    items: ['Hydraulic Pipes', 'Pneumatic Fittings', 'Hydraulic Hoses', 'Springs', 'Mechanical Seals', 'Industrial Chains', 'Transmission Components'],
  },
  {
    title: 'Foundry & Casting Materials',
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
  const engineeringItems: EngineeringItem[] = [
    {
      id: 'structural-alloy-steels',
      name: 'High-Strength Structural Alloy Steels & Billets',
      image: alloySteelsImg,
      manufacturingProcess:
        'Electric arc furnace (EAF) melted, argon oxygen decarburized (AOD), continuous cast into precision billets, hot rolled at 1,200°C, and quenched/tempered to achieve ultra-high yield strength.',
      specifications: ['AISI 4340 Alloy Steel', 'Chromium (1.1%)', 'Molybdenum (0.25%)', 'Nickel (1.8%)', 'Vanadium Trace'],
      technicalProperties:
        'Delivers high fatigue resistance, exceptional tensile strength, and impact toughness required for heavy machinery crankshafts, landing gears, and structural frames.',
    },
    {
      id: 'carbon-fiber-composites',
      name: 'Aerospace Grade Carbon Fiber Prepreg Sheets',
      image: carbonFiberImg,
      manufacturingProcess:
        'PAN-based 3K/12K continuous carbon fiber filaments impregnated with toughened epoxy resin matrix under vacuum hot-melt calibration, stored at -18°C cold chain prior to autoclave curing.',
      specifications: ['100% High Modulus PAN Carbon Fiber', 'Toughened Epoxy Matrix', 'Curing Agent Catalyst'],
      technicalProperties:
        'Offers exceptional strength-to-weight ratio, near-zero thermal expansion coefficient, and high vibration damping for drone frames, sports gear, and aircraft panels.',
    },
    {
      id: 'copper-alloys',
      name: 'High-Conductivity Beryllium Copper Rods & Strip',
      image: berylliumCopperImg,
      manufacturingProcess:
        'Vacuum induction melted C17200 alloy, cold-drawn, precipitation age-hardened at 315°C for maximum mechanical spring tension, and pickling-cleaned for oxide-free surfaces.',
      specifications: ['Copper (98%)', 'Beryllium (1.9%)', 'Cobalt (0.2%)', 'Trace Nickel'],
      technicalProperties:
        'Combines electrical conductivity of copper with tensile strength of hardened steel, non-sparking properties for hazardous oil/gas environments, and long cycle fatigue resistance.',
    },
    {
      id: 'engineering-polymers',
      name: 'Specialty PEEK & PTFE Engineering Polymer Stock Shapes',
      image: peekPtfeImg,
      manufacturingProcess:
        'Compression molded or high-pressure extruded Polyether Ether Ketone (PEEK) resin reinforced with 30% glass fiber, stress-relieved via programmed thermal annealing.',
      specifications: ['Virgin PEEK Resin', '30% Milled Glass Fiber Reinforcement', 'PTFE Dry Lubricant Filler'],
      technicalProperties:
        'Maintains dimensional stability up to 260°C continuous service, resists aggressive chemical solvents, and provides extremely low sliding friction for industrial bushings.',
    },
    {
      id: 'precision-ceramics',
      name: 'Industrial Zirconia (ZrO2) & Alumina Oxide Ceramics',
      image: zirconiaCeramicsImg,
      manufacturingProcess:
        'Yttria-stabilized zirconia (YSZ) sub-micron powder cold isostatically pressed (CIP) at 200 MPa, sintered at 1,500°C, and diamond wheel ground to sub-micron surface tolerances.',
      specifications: ['Yttria-Stabilized Zirconia (95% ZrO2 + 5% Y2O3)', 'High Purity Alumina (99.7% Al2O3)'],
      technicalProperties:
        'Extreme hardness (Mohs 9), extreme wear and thermal shock resistance, ideal for pump seal rings, cutting blades, and high-voltage electrical insulators.',
    },
    {
      id: 'aluminum-alloys',
      name: '7075-T6 Aerospace Aluminum Plates & Extrusions',
      image: aluminum7075Img,
      manufacturingProcess:
        'Direct chill cast aluminum ingots hot-rolled into heavy plates, solution heat-treated, stress-relieved by stretching (T651 temper), and artificial aged to peak mechanical strength.',
      specifications: ['Zinc (5.6%)', 'Magnesium (2.5%)', 'Copper (1.6%)', 'Chromium (0.23%)', 'Balance Aluminum'],
      technicalProperties:
        'One of the highest strength aluminum alloys available, comparable to many steels while maintaining low density for aerospace airframes and high-stress robotics.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Engineering Materials & Industrial Metallurgy"
      breadcrumbText="Engineering Materials"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Engineering Materials Exports — High-Quality Engineering Materials for Global Industries"
      filterLabel={`Engineering & Industrial Materials Catalog (${engineeringItems.length} Products):`}
      filterHeaderIcon={<Wrench className="w-5 h-5 text-[#0077B6]" />}
      allFilterLabel={`All Engineering Materials (${engineeringItems.length})`}
      getFilterButtonLabel={(item) => `${item.name.split(' ')[0]} ${item.name.split(' ')[1]}`}
      imageVariant="tall-cover"
      processLabel="Metallurgical Processing & Treatment:"
      tagsLabel="Alloy & Chemical Composition:"
      highlightLabel="Engineering Application & Benefits:"
      highlightTone="emerald"
      badgeText="ASTM / DIN"
      badgeIcon={<Cpu className="w-3.5 h-3.5 text-[#0077B6]" />}
      badgeClassName="bg-slate-100 text-slate-800 border-slate-300"
      afterFiltersSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Engineering Materials"
          items={ENGINEERING_FAQS}
        />
      }
      afterProductsSlot={
        <>
          <SectorExportRangeSection
            title="Engineering Materials Export Products"
            subtitle="Complete supply range across ferrous & non-ferrous metals, engineering components, hardware, polymers, and foundry castings"
            groups={EXPORT_PRODUCTS_RANGE}
          />
          <SectorMoreImagesSection
            subtitle="Structural Steel, Copper Coils, Aluminium Sheets, Precision Pipe Fittings & CNC Machining"
            images={MORE_IMAGES}
          />
        </>
      }
      items={engineeringItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.technicalProperties,
      }))}
    />
  );
};
