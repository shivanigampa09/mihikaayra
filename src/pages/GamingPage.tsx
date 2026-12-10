import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/gaming_exports_banner.webp';
import imgKeyboard from '../assets/images/gaming_keyboard_1786176304220.webp';
import imgMouse from '../assets/images/gaming_mouse_1786176323378.webp';
import imgHeadset from '../assets/images/gaming_headset_1786176336002.webp';
import imgChair from '../assets/images/gaming_chair_1786176347860.webp';
import imgMonitor from '../assets/images/gaming_monitor_1786176360911.webp';
import imgConsole from '../assets/images/gaming_console_1786176371819.webp';
import imgController from '../assets/images/gaming_controller_1786176384061.webp';
import imgCooling from '../assets/images/pc_cooling_kits_1786176453582.webp';
import imgVr from '../assets/images/vr_headset_1786176472013.webp';
import imgDesk from '../assets/images/desk_accessories_1786176490141.webp';

import galleryConsolesVr from '../assets/images/gaming_gallery_consoles_vr.webp';
import galleryRacingRig from '../assets/images/gaming_gallery_racing_rig.webp';
import galleryEsportsStation from '../assets/images/gaming_gallery_esports_station.webp';
import galleryUltrawideSetup from '../assets/images/gaming_gallery_ultrawide_setup.webp';

interface GamingItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  performanceHighlights: string;
}

const GAMING_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of gaming products are available in the international market?',
    paragraphs: [
      'The global gaming market offers a wide range of products, including gaming consoles, gaming PCs, laptops, monitors, keyboards, gaming mice, controllers, headsets, gaming chairs, accessories and virtual reality (VR) devices. These products cater to individual gamers, gaming centres, retailers and professional gaming businesses.',
    ],
  },
  {
    question: '2. Which are the leading gaming brands in the global market?',
    paragraphs: [
      'Some of the leading brands in the gaming industry include Sony PlayStation, Microsoft Xbox, Nintendo, ASUS ROG, MSI, Acer Predator, Lenovo Legion, Logitech G, Razer, Corsair and SteelSeries. These brands offer gaming hardware, accessories, consoles and advanced gaming technologies.',
    ],
  },
  {
    question: '3. What are the major applications of gaming products?',
    paragraphs: [
      'Gaming products are used for entertainment, professional esports, online multiplayer gaming, game development, gaming tournaments, streaming, virtual reality experiences and educational applications. Gaming equipment is also widely used in gaming centres and esports facilities.',
    ],
  },
  {
    question: '4. Does India participate in the international gaming market?',
    paragraphs: [
      'Yes. India is an emerging participant in the global gaming industry, with growing demand for gaming hardware, consoles, accessories and digital entertainment products. The country also has an expanding gaming development ecosystem and opportunities for international sourcing, distribution and trade.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing gaming equipment?',
    paragraphs: [
      'International buyers should consider product specifications, brand authenticity, technical performance, compatibility, warranty, quality standards, certifications, packaging, pricing and shipping requirements. Buyers should also verify the authenticity of products and applicable import regulations.',
    ],
  },
  {
    question: '6. Which gaming products have strong demand in international markets?',
    paragraphs: [
      'Gaming consoles, high-performance gaming PCs, gaming laptops, graphics cards, gaming monitors, mechanical keyboards, gaming mice, headsets, controllers, gaming chairs and VR equipment have demand across international markets. Demand varies according to consumer preferences, technology trends and regional market conditions.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global gaming industry?',
    paragraphs: [
      'The gaming industry offers significant opportunities through esports, cloud gaming, virtual reality, augmented reality, artificial intelligence, advanced gaming hardware, game development and next-generation gaming accessories. Growing international demand creates opportunities for global sourcing, product distribution, wholesale trading and international business partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Gaming Consoles',
    items: ['PlayStation Consoles', 'Xbox Consoles', 'Nintendo Consoles', 'Handheld Gaming Consoles', 'Retro Gaming Consoles'],
  },
  {
    title: 'Gaming Accessories',
    items: ['Gaming Controllers', 'Wireless Controllers', 'Gaming Headsets', 'Gaming Keyboards', 'Gaming Mice', 'Gaming Mouse Pads', 'Controller Chargers'],
  },
  {
    title: 'Gaming PCs & Laptops',
    items: ['Gaming Desktop PCs', 'Gaming Laptops', 'Gaming Monitors', 'Gaming Graphics Cards', 'Gaming Processors', 'RAM & Storage Devices'],
  },
  {
    title: 'Gaming Peripherals',
    items: ['Mechanical Keyboards', 'RGB Keyboards', 'Gaming Mice', 'Gaming Speakers', 'Gaming Microphones', 'Webcams', 'Streaming Equipment'],
  },
  {
    title: 'Virtual Reality (VR) & Augmented Reality (AR)',
    items: ['VR Headsets', 'VR Controllers', 'AR Glasses', 'VR Gaming Accessories', 'Motion Tracking Devices'],
  },
  {
    title: 'Arcade Gaming Equipment',
    items: ['Arcade Machines', 'Racing Simulator Machines', 'Gaming Cabinets', 'Air Hockey Tables', 'Electronic Gaming Machines'],
  },
  {
    title: 'Gaming Furniture',
    items: ['Gaming Chairs', 'Gaming Desks', 'Gaming Tables', 'Monitor Stands', 'Gaming Racks'],
  },
  {
    title: 'Mobile Gaming Accessories',
    items: ['Mobile Game Controllers', 'Phone Cooling Fans', 'Gaming Triggers', 'Mobile Gaming Headsets', 'Gaming Finger Sleeves'],
  },
  {
    title: 'Gaming Components & Electronics',
    items: ['Graphics Cards', 'Motherboards', 'Power Supply Units', 'Cooling Fans', 'SSD & HDD Storage', 'Gaming Cables & Adapters'],
  },
  {
    title: 'Esports & Streaming Equipment',
    items: ['Streaming Capture Cards', 'Stream Decks', 'Gaming Cameras', 'Studio Microphones', 'Green Screens', 'Streaming Lights'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryConsolesVr, caption: 'Gaming Consoles, RGB PCs & Handheld VR Systems' },
  { src: galleryRacingRig, caption: 'Sim Racing Wheels, Pedals & Ergonomic Chairs' },
  { src: galleryEsportsStation, caption: 'Esports Pro Monitors, Headsets & Wireless Controllers' },
  { src: galleryUltrawideSetup, caption: 'Ultrawide Displays, Keyboards & VR Gear' },
];

export const GamingPage: React.FC = () => {
  const gamingList: GamingItem[] = [
    {
      id: 'gaming-keyboards',
      name: 'Mechanical RGB Gaming Keyboards',
      image: imgKeyboard,
      manufacturingProcess:
        'High-precision SMT (Surface Mount Technology) circuit board assembly with hot-swappable mechanical switches, aircraft-grade anodized aluminum top plates, and double-shot PBT keycaps molded with translucent legends for per-key RGB backlighting.',
      specifications: [
        'Hot-Swappable Mechanical Switches',
        'Aircraft Aluminum Top Plate',
        'Double-Shot PBT Keycaps',
        'Detachable Braided Type-C Cable',
        'Anti-Ghosting N-Key Rollover',
      ],
      performanceHighlights:
        'Engineered for ultra-fast actuation, tactile response, zero latency, and extreme durability rated for 100 million keystrokes in competitive esports.',
    },
    {
      id: 'gaming-mouse',
      name: 'Ultra-Lightweight Wireless Gaming Mouse',
      image: imgMouse,
      manufacturingProcess:
        'Precision injection-molded honeycomb exoskeleton housing with 26,000 DPI optical sensor integration, optical micro-switches to eliminate double-clicking, PTFE virgin feet for frictionless glide, and low-latency 2.4GHz wireless transmission.',
      specifications: [
        '26,000 DPI Optical Sensor',
        'Optical Micro Switches',
        '100% Virgin Grade PTFE Feet',
        '59g Ultra-Light Shell',
        'Low-Latency 2.4GHz Wireless',
      ],
      performanceHighlights:
        'Provides sub-millisecond motion tracking precision, feather-light weight for rapid flick shots, and zero cable drag for competitive FPS titles.',
    },
    {
      id: 'gaming-headsets',
      name: '7.1 Surround Sound Gaming Headsets',
      image: imgHeadset,
      manufacturingProcess:
        '50mm neodymium magnetic drivers acoustically tuned inside noise-isolating earcups. Constructed with reinforced steel headband sliders, memory foam ear cushions covered in breathable cooling gel fabric, and detachable broadcast-quality noise-canceling microphone.',
      specifications: [
        '50mm Neodymium Audio Drivers',
        'Cooling-Gel Memory Foam Ear Cups',
        'Detachable Noise-Cancelling Mic',
        'Steel-Reinforced Frame',
        'Virtual 7.1 Spatial Sound',
      ],
      performanceHighlights:
        'Delivers immersive 360-degree directional spatial audio to pinpoint enemy footsteps while keeping ears cool during marathon gaming sessions.',
    },
    {
      id: 'gaming-chairs',
      name: 'Ergonomic Racing-Style Gaming Chairs',
      image: imgChair,
      manufacturingProcess:
        'Robot-welded 1.5mm tubular steel chassis surrounded by high-density cold-cured foam cushioning. Wrapped in breathable perforated PU leather, equipped with Class-4 explosion-proof gas lift cylinder, 4D adjustable armrests, and 165° reclining backrest.',
      specifications: [
        'High-Density Cold-Cured Molded Foam',
        'Breathable Perforated PU Leather',
        'Class-4 Hydraulic Gas Lift',
        '4D Multi-Directional Armrests',
        'Heavy-Duty Steel Base',
      ],
      performanceHighlights:
        'Offers total spinal lumbar support and custom posture adjustability to prevent fatigue during long streaming or competitive play.',
    },
    {
      id: 'gaming-monitors',
      name: '240Hz Curved QD-OLED Gaming Monitors',
      image: imgMonitor,
      manufacturingProcess:
        'Quantum-dot OLED panel manufacturing with 0.03ms GTG response time and 1000R curvature. Integrated with anti-glare etching, custom heatsink thermal management, and G-Sync/FreeSync Premium Pro synchronization controller boards.',
      specifications: [
        '240Hz Refresh Rate QD-OLED Panel',
        '0.03ms GTG Response Time',
        '1000R Immersive Curvature',
        'HDR TRUE BLACK 400',
        'HDMI 2.1 & DisplayPort 1.4',
      ],
      performanceHighlights:
        'Eliminates motion blur, ghosting, and screen tearing while providing infinite contrast ratios and deep vibrant colors for peak gaming performance.',
    },
    {
      id: 'gaming-consoles',
      name: 'Next-Gen Ultra HD Gaming Consoles',
      image: imgConsole,
      manufacturingProcess:
        'Custom AMD Zen 2 CPU and RDNA 2 GPU architecture fabricated on 7nm process technology. Features custom high-speed NVMe SSD storage controller (5.5GB/s raw throughput), liquid metal cooling interface, and quiet whisper fan ventilation system.',
      specifications: [
        'Custom 8-Core AMD Zen 2 CPU',
        '10.3 TFLOPS RDNA 2 GPU',
        '1TB Ultra-Fast Custom NVMe SSD',
        'Liquid Metal Thermal Compound',
        '4K 120Hz Ray Tracing Engine',
      ],
      performanceHighlights:
        'Delivers near-instantaneous game load times, realistic ray-traced lighting reflections, and silky-smooth 4K 120FPS gameplay.',
    },
    {
      id: 'controllers',
      name: 'Pro Wireless Gaming Controllers',
      image: imgController,
      manufacturingProcess:
        'Built with drift-free Hall Effect magnetic joystick sensors, dual haptic feedback actuators, adaptive tension triggers, textured rubberized grips, and remappable rear paddle switches on an anti-friction housing.',
      specifications: [
        'Hall Effect Drift-Free Joysticks',
        'Adaptive Haptic Trigger Actuators',
        'Remappable Rear Paddles',
        'Textured Non-Slip Grip',
        'Rechargeable 15-Hour Battery',
      ],
      performanceHighlights:
        'Ensures lifetime joystick precision without stick drift, tactile physical trigger immersion, and customizable button mappings for pro tournament play.',
    },
    {
      id: 'pc-gaming-accessories',
      name: 'PC Gaming Accessories & Cooling Kits',
      image: imgCooling,
      manufacturingProcess:
        'High-density braided PET sleeving on 18AWG copper power extension cables, magnetic addressable ARGB LED strips, GPU anti-sag support brackets, and high-static pressure PWM cooling fans with fluid dynamic bearings.',
      specifications: [
        '18AWG Braided Copper PSU Extensions',
        'Magnetic ARGB LED Light Strips',
        'Fluid Dynamic Bearing PWM Fans',
        'GPU Aluminum Support Arm',
      ],
      performanceHighlights:
        'Optimizes internal computer airflow, prevents heavy graphics card sag, and elevates custom PC chassis aesthetics with synchronized lighting.',
    },
    {
      id: 'vr-headsets',
      name: 'All-In-One Wireless VR Headsets',
      image: imgVr,
      manufacturingProcess:
        'Dual fast-switch LCD/OLED displays (4K resolution per eye) paired with pancake optical lenses for crisp clarity. Powered by mobile Snapdragon XR processors with 6DoF inside-out optical tracking cameras and spatial audio speakers.',
      specifications: [
        '4K Per-Eye Resolution Displays',
        'Pancake Optical Lens Architecture',
        'Inside-Out 6DoF Camera Tracking',
        'Qualcomm Snapdragon XR Processor',
        'Integrated 3D Spatial Audio',
      ],
      performanceHighlights:
        'Transports users into fully immersive 360-degree virtual reality environments with total freedom of motion and no tethering wires.',
    },
    {
      id: 'gaming-desk-accessories',
      name: 'Gaming Desk Accessories & Cable Organizers',
      image: imgDesk,
      manufacturingProcess:
        'Carbon-fiber textured MDF tabletop mounted on heavy-duty T-shaped steel legs with integrated full-desk micro-weave mousepad mat, headphone hook, cup holder, under-desk cable tray, and edge ambient LED lighting.',
      specifications: [
        'Carbon-Fiber Textured Waterproof Top',
        'Heavy-Duty Powder-Coated Steel Frame',
        'Full-Surface Micro-Weave Desk Mat',
        'Under-Desk Cable Management Tray',
        'Built-in Cup & Headphone Holders',
      ],
      performanceHighlights:
        'Provides a rock-solid, clutter-free, ergonomic workspace designed specifically to support heavy multi-monitor setups and gaming gear.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Gaming Gear & Esports Accessories"
      breadcrumbText="Gaming"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Gaming Exports — Gaming Consoles, Accessories and Equipment for Global Markets"
      filterLabel={`Filter by Gaming Item (${gamingList.length} Categories):`}
      allFilterLabel={`All Gaming Gear (${gamingList.length})`}
      imageVariant="compact-cover"
      processLabel="Engineering & Precision Build Process:"
      tagsLabel="Key Components & Tech Specifications:"
      highlightLabel="Ergonomics & Competitive Gaming Advantage:"
      afterFiltersSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Gaming Industry"
          items={GAMING_FAQS}
        />
      }
      afterProductsSlot={
        <>
          <SectorExportRangeSection
            title="Gaming Products Export"
            subtitle="Complete range of gaming consoles, esports peripherals, VR/AR hardware, streaming gear, components, and furniture"
            groups={EXPORT_PRODUCTS_RANGE}
          />
          <SectorMoreImagesSection
            subtitle="Esports Hardware, Consoles, Sim Racing Rigs, VR Headsets & Peripherals"
            images={MORE_IMAGES}
          />
        </>
      }
      items={gamingList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.performanceHighlights,
      }))}
    />
  );
};
