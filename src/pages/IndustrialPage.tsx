import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';

import solarPvImg from '../assets/images/industrial-solar-pv.jpg';
import pumpsImg from '../assets/images/industrial-pumps.jpg';
import valvesImg from '../assets/images/industrial-valves.jpg';
import transformersImg from '../assets/images/industrial-transformers.webp';
import safetyPpeImg from '../assets/images/industrial-safety-ppe.jpg';
import cncImg from '../assets/images/industrial-cnc.jpg';

interface IndustrialItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  applications: string;
}

export const IndustrialPage: React.FC = () => {
  const industrialList: IndustrialItem[] = [
    {
      id: 'transformers',
      name: 'High-Voltage Power & Distribution Transformers',
      image: transformersImg,
      manufacturingProcess: 'Cold-rolled grain-oriented (CRGO) silicon steel core lamination, electrolytic copper wire winding insulation, oil-immersed heat dissipation tanks, and IEC 60076 quality testing.',
      specifications: ['CRGO Silicon Steel Laminated Core', '99.9% Pure Electrolytic Copper Windings', 'Mineral / Synthetic Transformer Oil'],
      applications: 'Steps up or steps down grid voltage for electrical sub-stations, industrial factories, renewable solar farms, and urban power distribution grids.'
    },
    {
      id: 'cnc-machinery',
      name: 'Precision CNC Lathes & Milling Machinery',
      image: cncImg,
      manufacturingProcess: 'Meehanite cast iron vibration-damped bed casting, Siemens/Fanuc multi-axis CNC controllers, high-speed ceramic bearing spindles, and linear motion guideway precision assembly.',
      specifications: ['Heavy Meehanite Cast Iron Bed', 'Precision Ball Screws & Linear Guides', 'Fanuc / Siemens CNC Controller Unit'],
      applications: 'Enables high-precision metal cutting, turning, drilling, aerospace component machining, and complex automotive tool manufacturing.'
    },
    {
      id: 'industrial-pumps',
      name: 'Heavy-Duty Centrifugal & Submersible Pumps',
      image: pumpsImg,
      manufacturingProcess: 'Investment-cast duplex stainless steel / bronze impellers, dynamic balancing, mechanical silicon carbide seals, and IP68 heavy-duty electric motor integration.',
      specifications: ['Duplex Stainless Steel Impellers', 'Silicon Carbide Mechanical Seals', 'IE3 Premium Efficiency Copper Motor'],
      applications: 'Pumps industrial wastewater, agricultural irrigation water, chemical fluids, high-pressure boiler feed, and municipal water supply.'
    },
    {
      id: 'solar-pv-panels',
      name: 'Commercial Solar PV Modules & Inverters',
      image: solarPvImg,
      manufacturingProcess: 'N-type TOPCon / PERC monocrystalline silicon solar cells encased with low-iron anti-reflective tempered glass, EVA encapsulation, and anodized aluminum alloy frames.',
      specifications: ['Monocrystalline N-Type Solar Cells', 'Low-Iron Anti-Reflective Glass', 'Anodized Aluminum Metal Frame'],
      applications: 'Generates clean renewable solar electricity for commercial rooftop installations, utility-scale solar farms, and microgrids.'
    },
    {
      id: 'valves-fittings',
      name: 'High-Pressure Industrial Valves & Flanges',
      image: valvesImg,
      manufacturingProcess: 'Forged carbon steel and ASTM A351 CF8M stainless steel body casting, hard-faced Stellite seating, hydrostatic pressure testing up to 10,000 PSI.',
      specifications: ['ASTM A351 Stainless Steel Body', 'Stellite Hard-Faced Valve Seat', 'Graphite High-Temp Gasket Seals'],
      applications: 'Controls fluid flow, pressure, and isolation in oil & gas refineries, chemical plants, steam pipelines, and water treatment facilities.'
    },
    {
      id: 'safety-gear',
      name: 'Industrial Safety Equipment & PPE Gear',
      image: safetyPpeImg,
      manufacturingProcess: 'Impact-resistant Kevlar and HDPE safety helmets, steel-toe composite safety shoes, flame-retardant Nomex coveralls, and anti-fall safety harnesses.',
      specifications: ['High-Impact Polyethylene (HDPE)', 'Kevlar / Steel Toe Cap Composite', 'Flame-Retardant Nomex Fabric'],
      applications: 'Protects industrial workforce, construction workers, and engineers against electrical arc, physical impacts, thermal burns, and falls.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Industrial Equipment & Heavy Machinery"
      breadcrumbText="Industrial"
      headerImage={solarPvImg}
      filterLabel={`Filter by Industrial Category (${industrialList.length} Categories):`}
      allFilterLabel={`All Industrial Machinery (${industrialList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing & Testing Standard:"
      tagsLabel="Core Materials & Engineering Grade:"
      highlightLabel="Application & Global Utility:"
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
