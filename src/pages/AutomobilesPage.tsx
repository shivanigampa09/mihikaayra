import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/automobile_exports_banner.webp';

import galleryEngineParts from '../assets/images/auto_gallery_engine_parts.webp';
import galleryAgriTractor from '../assets/images/auto_gallery_agri_tractor.webp';
import galleryEvSuvCharging from '../assets/images/auto_gallery_ev_suv_charging.webp';
import galleryEvSolarStation from '../assets/images/auto_gallery_ev_solar_station.webp';
import galleryPortTrucks from '../assets/images/auto_gallery_port_trucks.webp';
import galleryHighwayTruck from '../assets/images/auto_gallery_highway_truck.webp';
import galleryLuxuryShowroom from '../assets/images/auto_gallery_luxury_showroom.webp';
import galleryLuxurySedan from '../assets/images/auto_gallery_luxury_sedan.webp';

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

const AUTOMOBILE_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Passenger Vehicles',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=640&q=75',
    items: ['New Cars', 'Used Cars', 'SUVs', 'Sedans', 'Luxury Cars', 'Electric Cars (EV)'],
  },
  {
    title: 'Commercial Vehicles',
    image: 'https://images.unsplash.com/photo-1768638687895-b5ee4a586c7f?auto=format&fit=crop&w=640&q=75',
    items: ['Trucks', 'Mini Trucks', 'Buses', 'Vans', 'Pickup Trucks', 'Tanker Trucks'],
  },
  {
    title: 'Two Wheelers',
    image: 'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=640&q=75',
    items: ['Motorcycles', 'Scooters', 'Electric Scooters', 'Mopeds', 'Used Bikes'],
  },
  {
    title: 'Automobile Spare Parts',
    image: 'https://images.unsplash.com/photo-1632733711679-529326f6db12?auto=format&fit=crop&w=640&q=75',
    items: ['Engines', 'Gearboxes', 'Clutches', 'Brake Parts', 'Suspension Parts', 'Radiators', 'Oil Filters', 'Air Filters', 'Batteries'],
  },
  {
    title: 'Car Body Parts',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=640&q=75',
    items: ['Bumpers', 'Headlights', 'Taillights', 'Car Doors', 'Side Mirrors', 'Bonnet', 'Fenders', 'Windscreens'],
  },
  {
    title: 'Tyres & Wheels',
    image: 'https://images.unsplash.com/photo-1645455479801-df51d0e19048?auto=format&fit=crop&w=640&q=75',
    items: ['Car Tyres', 'Truck Tyres', 'Motorcycle Tyres', 'Alloy Wheels', 'Steel Rims', 'Tubes'],
  },
  {
    title: 'Automobile Accessories',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=640&q=75',
    items: ['Seat Covers', 'Floor Mats', 'Car Audio Systems', 'GPS Navigation Systems', 'Dash Cameras', 'LED Lights', 'Car Cleaning Accessories'],
  },
  {
    title: 'Engine & Transmission Parts',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=640&q=75',
    items: ['Diesel Engines', 'Petrol Engines', 'Engine Components', 'Transmission Systems', 'Fuel Pumps', 'Alternators', 'Starters'],
  },
  {
    title: 'Electric Vehicle Products',
    image: 'https://images.unsplash.com/photo-1780690165069-32978b08e556?auto=format&fit=crop&w=640&q=75',
    items: ['Electric Cars', 'Electric Scooters', 'EV Batteries', 'Electric Motors', 'EV Chargers', 'Battery Components'],
  },
  {
    title: 'Agricultural Vehicles & Machinery',
    image: 'https://images.unsplash.com/photo-1527847263472-aa5338d178b8?auto=format&fit=crop&w=640&q=75',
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
  return (
    <SectorLiveCatalogView
      pageTitle="Auto Mobile"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Automobile Exports — Luxury Cars, Electric Vehicles, Automobiles, Engines, and Spare Parts"
      faqSlot={<SectorFaqSection title="FAQs – Indian Automobile Industry" items={AUTOMOBILE_FAQS} />}
      categories={AUTOMOBILE_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Automotive Fleet, Electric Mobility, Heavy Trucks, Tractors & Precision Components"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
