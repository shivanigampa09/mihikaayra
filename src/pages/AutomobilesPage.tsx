import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/automobile_exports_banner.webp';
import imgCargoTrucks from '../assets/images/heavy_cargo_trucks_1786176219238.webp';
import imgScooters from '../assets/images/electric_scooters_1786176233705.webp';
import imgRickshaws from '../assets/images/e_rickshaws_1786176247131.webp';
import imgSpareParts from '../assets/images/auto_spare_parts_1786176260166.webp';
import imgTractors from '../assets/images/agricultural_tractors_1786176274892.webp';
import imgBatteries from '../assets/images/industrial_ev_batteries_1786176288833.webp';

import galleryEngineParts from '../assets/images/auto_gallery_engine_parts.webp';
import galleryAgriTractor from '../assets/images/auto_gallery_agri_tractor.webp';
import galleryEvSuvCharging from '../assets/images/auto_gallery_ev_suv_charging.webp';
import galleryEvSolarStation from '../assets/images/auto_gallery_ev_solar_station.webp';
import galleryPortTrucks from '../assets/images/auto_gallery_port_trucks.webp';
import galleryHighwayTruck from '../assets/images/auto_gallery_highway_truck.webp';
import galleryLuxuryShowroom from '../assets/images/auto_gallery_luxury_showroom.webp';
import galleryLuxurySedan from '../assets/images/auto_gallery_luxury_sedan.webp';

interface AutoItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  application: string;
}

const AUTOMOBILE_FAQS: SectorFaqItem[] = [
  {
    question: '1. What is the current status of the automobile industry in India?',
    paragraphs: [
      "India has one of the world's largest and fastest-growing automobile industries. The sector continues to expand through strong domestic demand, advanced manufacturing, electric vehicle adoption and increasing international exports. In FY 2025–26, India produced approximately 34.71 million vehicles, sold 28.26 million vehicles domestically and exported 6.65 million vehicles. The industry is witnessing significant growth across passenger cars, commercial vehicles, two-wheelers, three-wheelers and electric vehicles.",
    ],
  },
  {
    question: '2. Which are the top automobile companies in India?',
    intro:
      'India is home to several leading automobile manufacturers with strong domestic and international market presence. Some of the major companies include:',
    bullets: [
      'Maruti Suzuki India',
      'Tata Motors',
      'Mahindra & Mahindra',
      'Hyundai Motor India',
      'Toyota Kirloskar Motor',
      'Kia India',
      'Honda Cars India',
      'Hero MotoCorp',
      'Bajaj Auto',
      'TVS Motor Company',
      'Ashok Leyland',
      'Eicher Motors',
    ],
    closing:
      'These companies operate across passenger vehicles, commercial vehicles, two-wheelers, electric vehicles and automotive components.',
  },
  {
    question: "3. How is the Indian automobile industry contributing to the country's economy?",
    paragraphs: [
      "The Indian automobile industry plays a major role in strengthening the country's economy. It contributes to manufacturing growth, employment generation, technological innovation, international trade and infrastructure development. The sector contributes approximately 15% of India's GST collections and supports around 30 million direct and indirect jobs across the automotive value chain. Automobile exports also generate valuable foreign exchange and strengthen India's position in global markets.",
    ],
  },
  {
    question: '4. What are the major automobile clusters in India?',
    paragraphs: [
      'India has several major automobile manufacturing and automotive component clusters that support large-scale production, supply chains and exports.',
    ],
    intro: 'The key automobile clusters include:',
    bullets: [
      'North India: Delhi, Gurgaon, Manesar and Faridabad.',
      'West India: Pune, Mumbai, Nashik, Aurangabad and Sanand.',
      'South India: Chennai, Bengaluru, Hosur and Anantapur.',
      'East India: Kolkata and Jamshedpur.',
      'Central India: Pithampur and Indore.',
    ],
    closing:
      'These industrial hubs provide access to manufacturing facilities, skilled labour, component suppliers, logistics networks and export infrastructure.',
  },
  {
    question: '5. How is the Indian government supporting the automobile sector?',
    paragraphs: [
      'The Government of India is actively supporting the automobile industry through various policies and initiatives aimed at strengthening domestic manufacturing, encouraging innovation and promoting sustainable mobility.',
    ],
    intro: 'Major government initiatives include:',
    bullets: [
      'Production Linked Incentive (PLI) Scheme for Automobiles and Auto Components.',
      'PM E-DRIVE Scheme for electric vehicle adoption.',
      'Advanced Chemistry Cell (ACC) Battery Manufacturing Scheme.',
      'Electric vehicle charging infrastructure development.',
      'Automotive testing and research infrastructure.',
      'Initiatives promoting domestic manufacturing and automotive exports.',
    ],
    closing:
      'These initiatives aim to make India a globally competitive automobile manufacturing and export destination.',
  },
  {
    question: '6. Which Indian car manufacturers lead the domestic and global markets?',
    paragraphs: [
      'India has several established car manufacturers serving both domestic and international markets. Maruti Suzuki is a leading passenger vehicle manufacturer in India, while Tata Motors and Mahindra & Mahindra have strong positions in passenger and commercial vehicle segments. Hyundai, Toyota, Kia and other international manufacturers also have significant manufacturing and market presence in India.',
      "Indian manufacturers are expanding their global reach through vehicle exports, international partnerships and advanced automotive technologies. Maruti Suzuki, Tata Motors and Mahindra & Mahindra are among the important Indian automotive companies contributing to India's international automotive trade.",
    ],
  },
  {
    question: '7. What are the future opportunities for the automobile industry in India?',
    paragraphs: [
      'The Indian automobile industry offers significant opportunities for domestic and international businesses. Growing demand, technological advancements and global supply-chain expansion are creating new opportunities across multiple segments.',
    ],
    intro: 'Key future opportunities include:',
    bullets: [
      'Electric vehicles (EVs) and hybrid vehicles.',
      'Luxury cars and premium automobiles.',
      'Commercial vehicles and transportation solutions.',
      'Automobile engines and spare parts.',
      'Automotive components and accessories.',
      'EV batteries and charging infrastructure.',
      'Vehicle manufacturing and assembly.',
      'International automobile exports and global trading.',
      'Used vehicles and automotive recycling.',
    ],
    closing:
      'With its strong manufacturing capabilities, skilled workforce and expanding export network, India is emerging as an important global destination for automobile sourcing, trading and business partnerships.',
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Passenger Vehicles',
    items: ['New Cars', 'Used Cars', 'SUVs', 'Sedans', 'Luxury Cars', 'Electric Cars (EV)'],
  },
  {
    title: 'Commercial Vehicles',
    items: ['Trucks', 'Mini Trucks', 'Buses', 'Vans', 'Pickup Trucks', 'Tanker Trucks'],
  },
  {
    title: 'Two Wheelers',
    items: ['Motorcycles', 'Scooters', 'Electric Scooters', 'Mopeds', 'Used Bikes'],
  },
  {
    title: 'Automobile Spare Parts',
    items: ['Engines', 'Gearboxes', 'Clutches', 'Brake Parts', 'Suspension Parts', 'Radiators', 'Oil Filters', 'Air Filters', 'Batteries'],
  },
  {
    title: 'Car Body Parts',
    items: ['Bumpers', 'Headlights', 'Taillights', 'Car Doors', 'Side Mirrors', 'Bonnet', 'Fenders', 'Windscreens'],
  },
  {
    title: 'Tyres & Wheels',
    items: ['Car Tyres', 'Truck Tyres', 'Motorcycle Tyres', 'Alloy Wheels', 'Steel Rims', 'Tubes'],
  },
  {
    title: 'Automobile Accessories',
    items: ['Seat Covers', 'Floor Mats', 'Car Audio Systems', 'GPS Navigation Systems', 'Dash Cameras', 'LED Lights', 'Car Cleaning Accessories'],
  },
  {
    title: 'Engine & Transmission Parts',
    items: ['Diesel Engines', 'Petrol Engines', 'Engine Components', 'Transmission Systems', 'Fuel Pumps', 'Alternators', 'Starters'],
  },
  {
    title: 'Electric Vehicle Products',
    items: ['Electric Cars', 'Electric Scooters', 'EV Batteries', 'Electric Motors', 'EV Chargers', 'Battery Components'],
  },
  {
    title: 'Agricultural Vehicles & Machinery',
    items: ['Tractors', 'Tractor Spare Parts', 'Harvesters', 'Agricultural Trailers', 'Farm Machinery'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryEngineParts, caption: 'Precision Engines & OEM Spare Parts' },
  { src: galleryAgriTractor, caption: 'Heavy-Duty Agricultural Tractors' },
  { src: galleryEvSuvCharging, caption: 'Next-Gen Electric SUVs' },
  { src: galleryEvSolarStation, caption: 'EV Fleets & Solar Charging Solutions' },
  { src: galleryPortTrucks, caption: 'Export Port Pickup & Container Fleet' },
  { src: galleryHighwayTruck, caption: 'Long-Haul Commercial Freight Trucks' },
  { src: galleryLuxuryShowroom, caption: 'Luxury Sedans & Performance Cars' },
  { src: galleryLuxurySedan, caption: 'Executive Premium Automobiles' },
];

export const AutomobilesPage: React.FC = () => {
  const autoList: AutoItem[] = [
    {
      id: 'commercial-trucks',
      name: 'Heavy Commercial Cargo Trucks & Tippers',
      image: imgCargoTrucks,
      manufacturingProcess:
        'High-tensile steel chassis frame welding, turbocharged common-rail diesel engine integration, ABS pneumatic braking systems, and ergonomic sleeper cabs compliant with Euro VI / BS6 emission norms.',
      specifications: [
        'High-Strength Structural Steel Chassis',
        'Common Rail Diesel Engine Assembly',
        'Pneumatic Air Brakes & ABS',
      ],
      application:
        'Engineered for long-haul freight distribution, mining operations, heavy logistics, and reliable multi-terrain cargo transport.',
    },
    {
      id: 'electric-two-wheelers',
      name: 'High-Speed Electric Scooters & E-Motorcycles',
      image: imgScooters,
      manufacturingProcess:
        'Lightweight aluminum alloy frame construction, IP67 waterproof lithium-ion battery pack assembly, BLDC hub motor integration, and smart IoT digital telematics dashboards.',
      specifications: [
        'IP67 Removable Li-ion Battery Pack',
        'High-Torque BLDC Hub Motor',
        'Regenerative Braking ECU Controller',
      ],
      application:
        'Delivers zero-emission eco-friendly urban commuting, low operational costs, rapid charging capabilities, and quiet smooth acceleration.',
    },
    {
      id: 'e-rickshaws',
      name: 'Passenger & Freight Cargo E-Rickshaws',
      image: imgRickshaws,
      manufacturingProcess:
        'Heavy-duty tubular steel frame chassis, high-torque geared axle motors, deep-cycle lead-acid/LFP battery packs, and weather-proof fiber reinforced plastic (FRP) body roofs.',
      specifications: [
        'Heavy Tubular Steel Framework',
        'High-Torque Differential Gear Axle',
        'LFP Battery Pack with Smart BMS',
      ],
      application:
        'Provides cost-effective last-mile urban passenger transit, commercial market delivery, and low-maintenance green transport.',
    },
    {
      id: 'auto-spare-parts',
      name: 'OEM Auto Spare Parts & Engine Components',
      image: imgSpareParts,
      manufacturingProcess:
        'Precision CNC machining, induction hardening, and drop-forging of alloy steel pistons, crankshafts, brake rotors, clutch plates, and oil filters.',
      specifications: [
        'Forged Alloy Steel Components',
        'Asbestos-Free Ceramic Friction Pads',
        'Synthetic Rubber Gaskets & Seals',
      ],
      application:
        'Ensures exact OEM fitment, high thermal endurance, reduced vehicle wear and tear, and maximum operational safety.',
    },
    {
      id: 'tractors',
      name: 'Agricultural Tractors & Farm Implements',
      image: imgTractors,
      manufacturingProcess:
        'Heavy diesel engine assembly paired with dual-clutch synchromesh gearboxes, 3-point hydraulic hitch linkage systems, and heavy-duty treaded tractor tires.',
      specifications: [
        'High-Torque Fuel Efficient Diesel Engine',
        'Cat-II 3-Point Hydraulic Linkage',
        'Heavy Steel Wheel Rims & Treaded Tires',
      ],
      application:
        'Powers agricultural tillage, ploughing, seed drilling, crop hauling, and heavy-duty farm implement towing.',
    },
    {
      id: 'batteries',
      name: 'Industrial & EV Automotive Batteries',
      image: imgBatteries,
      manufacturingProcess:
        'High-purity lead calcium alloy grids or lithium iron phosphate (LiFePO4) cell stacking enclosed in shock-resistant polypropylene heat-sealed casings with integrated BMS.',
      specifications: [
        'High-Density LiFePO4 / Lead Calcium Cells',
        'Smart Battery Management System (BMS)',
        'Heat-Sealed Polypropylene Case',
      ],
      application:
        'Provides reliable high-cranking cold amps, deep discharge cycle resistance, and long service life for commercial vehicles and ESS.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Auto Mobile"
      breadcrumbText="Auto Mobile"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Automobile Exports — Luxury Cars, Electric Vehicles, Automobiles, Engines, and Spare Parts"
      filterLabel={`Filter by Auto Mobile Category (${autoList.length} Categories):`}
      allFilterLabel={`All Auto Mobile Products (${autoList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing & Engineering Standard:"
      tagsLabel="Core Materials & Technical Components:"
      highlightLabel="Application & Global Utility:"
      afterFiltersSlot={
        <SectorFaqSection title="FAQs – Indian Automobile Industry" items={AUTOMOBILE_FAQS} />
      }
      afterProductsSlot={
        <>
          <SectorExportRangeSection
            title="Automobile Export Products"
            subtitle="Complete export range across passenger, commercial, EV, two-wheeler, spare parts, and agricultural machinery lines"
            groups={EXPORT_PRODUCTS_RANGE}
          />
          <SectorMoreImagesSection
            subtitle="Automotive Fleet, Electric Mobility, Heavy Trucks, Tractors & Precision Components"
            images={MORE_IMAGES}
          />
        </>
      }
      items={autoList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.application,
      }))}
    />
  );
};
