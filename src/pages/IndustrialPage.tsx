import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/industrial_exports_banner.webp';
import solarPvImg from '../assets/images/industrial-solar-pv.webp';
import pumpsImg from '../assets/images/industrial-pumps.webp';
import valvesImg from '../assets/images/industrial-valves.webp';
import transformersImg from '../assets/images/industrial-transformers.webp';
import safetyPpeImg from '../assets/images/industrial-safety-ppe.webp';
import cncImg from '../assets/images/industrial-cnc.webp';

import gallerySteelMill from '../assets/images/industrial_gallery_steel_mill.webp';
import galleryMiningLoader from '../assets/images/industrial_gallery_mining_loader.webp';
import galleryCrawlerCrane from '../assets/images/industrial_gallery_crawler_crane.webp';
import galleryExcavator from '../assets/images/industrial_gallery_excavator.webp';

interface IndustrialItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  applications: string;
}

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Industrial Machinery',
    items: ['Manufacturing Machines', 'CNC Machines', 'Lathe Machines', 'Milling Machines', 'Drilling Machines', 'Cutting Machines', 'Grinding Machines'],
  },
  {
    title: 'Construction Equipment',
    items: ['Excavators', 'Bulldozers', 'Cranes', 'Forklifts', 'Concrete Mixers', 'Road Rollers', 'Loaders'],
  },
  {
    title: 'Agricultural & Food Processing Equipment',
    items: ['Rice Milling Machines', 'Flour Milling Machines', 'Oil Extraction Machines', 'Food Processing Machines', 'Packaging Machines', 'Grain Cleaning Machines'],
  },
  {
    title: 'Electrical & Power Equipment',
    items: ['Industrial Generators', 'Electric Motors', 'Transformers', 'Power Distribution Panels', 'Industrial UPS Systems', 'Control Panels'],
  },
  {
    title: 'Pumps & Compressors',
    items: ['Water Pumps', 'Industrial Pumps', 'Air Compressors', 'Hydraulic Pumps', 'Vacuum Pumps', 'Submersible Pumps'],
  },
  {
    title: 'Material Handling Equipment',
    items: ['Forklifts', 'Conveyor Belts', 'Pallet Trucks', 'Hoists', 'Industrial Cranes', 'Lifting Equipment'],
  },
  {
    title: 'Packaging & Filling Equipment',
    items: ['Automatic Packaging Machines', 'Bottle Filling Machines', 'Sealing Machines', 'Labeling Machines', 'Wrapping Machines', 'Vacuum Packaging Machines'],
  },
  {
    title: 'Welding & Fabrication Equipment',
    items: ['Welding Machines', 'Plasma Cutting Machines', 'Laser Cutting Machines', 'Metal Fabrication Machines', 'CNC Cutting Equipment'],
  },
  {
    title: 'Industrial Tools & Components',
    items: ['Hydraulic Cylinders', 'Bearings', 'Industrial Valves', 'Gearboxes', 'Industrial Pipes', 'Fasteners', 'Mechanical Components'],
  },
  {
    title: 'Textile & Printing Machinery',
    items: ['Textile Machines', 'Sewing Machines', 'Embroidery Machines', 'Printing Machines', 'Fabric Cutting Machines', 'Knitting Machines'],
  },
  {
    title: 'Chemical & Pharmaceutical Equipment',
    items: ['Industrial Mixers', 'Reactors', 'Storage Tanks', 'Pharmaceutical Processing Machines', 'Laboratory Equipment', 'Industrial Filters'],
  },
  {
    title: 'Mining & Heavy Equipment',
    items: ['Mining Machinery', 'Drilling Rigs', 'Stone Crushers', 'Screening Machines', 'Conveyor Systems', 'Earthmoving Equipment'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: gallerySteelMill, caption: 'Automated Steel Rolling Mill & Processing Plant' },
  { src: galleryMiningLoader, caption: 'Heavy Wheel Loaders & Quarry Haulers' },
  { src: galleryCrawlerCrane, caption: 'Heavy Crawler Cranes & Structural Lifting' },
  { src: galleryExcavator, caption: 'Hydraulic Excavators & Mining Earthmovers' },
];

export const IndustrialPage: React.FC = () => {
  const industrialList: IndustrialItem[] = [
    {
      id: 'transformers',
      name: 'High-Voltage Power & Distribution Transformers',
      image: transformersImg,
      manufacturingProcess:
        'Cold-rolled grain-oriented (CRGO) silicon steel core lamination, electrolytic copper wire winding insulation, oil-immersed heat dissipation tanks, and IEC 60076 quality testing.',
      specifications: ['CRGO Silicon Steel Laminated Core', '99.9% Pure Electrolytic Copper Windings', 'Mineral / Synthetic Transformer Oil'],
      applications:
        'Steps up or steps down grid voltage for electrical sub-stations, industrial factories, renewable solar farms, and urban power distribution grids.',
    },
    {
      id: 'cnc-machinery',
      name: 'Precision CNC Lathes & Milling Machinery',
      image: cncImg,
      manufacturingProcess:
        'Meehanite cast iron vibration-damped bed casting, Siemens/Fanuc multi-axis CNC controllers, high-speed ceramic bearing spindles, and linear motion guideway precision assembly.',
      specifications: ['Heavy Meehanite Cast Iron Bed', 'Precision Ball Screws & Linear Guides', 'Fanuc / Siemens CNC Controller Unit'],
      applications:
        'Enables high-precision metal cutting, turning, drilling, aerospace component machining, and complex automotive tool manufacturing.',
    },
    {
      id: 'industrial-pumps',
      name: 'Heavy-Duty Centrifugal & Submersible Pumps',
      image: pumpsImg,
      manufacturingProcess:
        'Investment-cast duplex stainless steel / bronze impellers, dynamic balancing, mechanical silicon carbide seals, and IP68 heavy-duty electric motor integration.',
      specifications: ['Duplex Stainless Steel Impellers', 'Silicon Carbide Mechanical Seals', 'IE3 Premium Efficiency Copper Motor'],
      applications:
        'Pumps industrial wastewater, agricultural irrigation water, chemical fluids, high-pressure boiler feed, and municipal water supply.',
    },
    {
      id: 'solar-pv-panels',
      name: 'Commercial Solar PV Modules & Inverters',
      image: solarPvImg,
      manufacturingProcess:
        'N-type TOPCon / PERC monocrystalline silicon solar cells encased with low-iron anti-reflective tempered glass, EVA encapsulation, and anodized aluminum alloy frames.',
      specifications: ['Monocrystalline N-Type Solar Cells', 'Low-Iron Anti-Reflective Glass', 'Anodized Aluminum Metal Frame'],
      applications:
        'Generates clean renewable solar electricity for commercial rooftop installations, utility-scale solar farms, and microgrids.',
    },
    {
      id: 'valves-fittings',
      name: 'High-Pressure Industrial Valves & Flanges',
      image: valvesImg,
      manufacturingProcess:
        'Forged carbon steel and ASTM A351 CF8M stainless steel body casting, hard-faced Stellite seating, hydrostatic pressure testing up to 10,000 PSI.',
      specifications: ['ASTM A351 Stainless Steel Body', 'Stellite Hard-Faced Valve Seat', 'Graphite High-Temp Gasket Seals'],
      applications:
        'Controls fluid flow, pressure, and isolation in oil & gas refineries, chemical plants, steam pipelines, and water treatment facilities.',
    },
    {
      id: 'safety-gear',
      name: 'Industrial Safety Equipment & PPE Gear',
      image: safetyPpeImg,
      manufacturingProcess:
        'Impact-resistant Kevlar and HDPE safety helmets, steel-toe composite safety shoes, flame-retardant Nomex coveralls, and anti-fall safety harnesses.',
      specifications: ['High-Impact Polyethylene (HDPE)', 'Kevlar / Steel Toe Cap Composite', 'Flame-Retardant Nomex Fabric'],
      applications:
        'Protects industrial workforce, construction workers, and engineers against electrical arc, physical impacts, thermal burns, and falls.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Industrial Equipment & Heavy Machinery"
      breadcrumbText="Industrial"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Industrial Equipment Exports — Supplying World-Class Industrial Machinery and Equipment Globally"
      filterLabel={`Filter by Industrial Category (${industrialList.length} Categories):`}
      allFilterLabel={`All Industrial Machinery (${industrialList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing & Testing Standard:"
      tagsLabel="Core Materials & Engineering Grade:"
      highlightLabel="Application & Global Utility:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Industrial Equipment"
            items={INDUSTRIAL_FAQS}
          />
          <SectorExportRangeSection
            title="Industrial Equipment Export Products"
            subtitle="Heavy industrial machinery, construction fleets, processing plants, power systems, and mechanical equipment"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Manufacturing Plants, Construction Equipment, Heavy Cranes & Mining Machinery"
          images={MORE_IMAGES}
        />
      }
      items={industrialList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.applications,
      }))}
    />
  );
};
