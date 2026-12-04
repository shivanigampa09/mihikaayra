import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';

import imgCargoTrucks from '../assets/images/heavy_cargo_trucks_1786176219238.jpg';
import imgScooters from '../assets/images/electric_scooters_1786176233705.jpg';
import imgRickshaws from '../assets/images/e_rickshaws_1786176247131.jpg';
import imgSpareParts from '../assets/images/auto_spare_parts_1786176260166.jpg';
import imgTractors from '../assets/images/agricultural_tractors_1786176274892.jpg';
import imgBatteries from '../assets/images/industrial_ev_batteries_1786176288833.jpg';

interface AutoItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  application: string;
}

export const AutomobilesPage: React.FC = () => {
  const autoList: AutoItem[] = [
    {
      id: 'commercial-trucks',
      name: 'Heavy Commercial Cargo Trucks & Tippers',
      image: imgCargoTrucks,
      manufacturingProcess: 'High-tensile steel chassis frame welding, turbocharged common-rail diesel engine integration, ABS pneumatic braking systems, and ergonomic sleeper cabs compliant with Euro VI / BS6 emission norms.',
      specifications: ['High-Strength Structural Steel Chassis', 'Common Rail Diesel Engine Assembly', 'Pneumatic Air Brakes & ABS'],
      application: 'Engineered for long-haul freight distribution, mining operations, heavy logistics, and reliable multi-terrain cargo transport.'
    },
    {
      id: 'electric-two-wheelers',
      name: 'High-Speed Electric Scooters & E-Motorcycles',
      image: imgScooters,
      manufacturingProcess: 'Lightweight aluminum alloy frame construction, IP67 waterproof lithium-ion battery pack assembly, BLDC hub motor integration, and smart IoT digital telematics dashboards.',
      specifications: ['IP67 Removable Li-ion Battery Pack', 'High-Torque BLDC Hub Motor', 'Regenerative Braking ECU Controller'],
      application: 'Delivers zero-emission eco-friendly urban commuting, low operational costs, rapid charging capabilities, and quiet smooth acceleration.'
    },
    {
      id: 'e-rickshaws',
      name: 'Passenger & Freight Cargo E-Rickshaws',
      image: imgRickshaws,
      manufacturingProcess: 'Heavy-duty tubular steel frame chassis, high-torque geared axle motors, deep-cycle lead-acid/LFP battery packs, and weather-proof fiber reinforced plastic (FRP) body roofs.',
      specifications: ['Heavy Tubular Steel Framework', 'High-Torque Differential Gear Axle', 'LFP Battery Pack with Smart BMS'],
      application: 'Provides cost-effective last-mile urban passenger transit, commercial market delivery, and low-maintenance green transport.'
    },
    {
      id: 'auto-spare-parts',
      name: 'OEM Auto Spare Parts & Engine Components',
      image: imgSpareParts,
      manufacturingProcess: 'Precision CNC machining, induction hardening, and drop-forging of alloy steel pistons, crankshafts, brake rotors, clutch plates, and oil filters.',
      specifications: ['Forged Alloy Steel Components', 'Asbestos-Free Ceramic Friction Pads', 'Synthetic Rubber Gaskets & Seals'],
      application: 'Ensures exact OEM fitment, high thermal endurance, reduced vehicle wear and tear, and maximum operational safety.'
    },
    {
      id: 'tractors',
      name: 'Agricultural Tractors & Farm Implements',
      image: imgTractors,
      manufacturingProcess: 'Heavy diesel engine assembly paired with dual-clutch synchromesh gearboxes, 3-point hydraulic hitch linkage systems, and heavy-duty treaded tractor tires.',
      specifications: ['High-Torque Fuel Efficient Diesel Engine', 'Cat-II 3-Point Hydraulic Linkage', 'Heavy Steel Wheel Rims & Treaded Tires'],
      application: 'Powers agricultural tillage, ploughing, seed drilling, crop hauling, and heavy-duty farm implement towing.'
    },
    {
      id: 'batteries',
      name: 'Industrial & EV Automotive Batteries',
      image: imgBatteries,
      manufacturingProcess: 'High-purity lead calcium alloy grids or lithium iron phosphate (LiFePO4) cell stacking enclosed in shock-resistant polypropylene heat-sealed casings with integrated BMS.',
      specifications: ['High-Density LiFePO4 / Lead Calcium Cells', 'Smart Battery Management System (BMS)', 'Heat-Sealed Polypropylene Case'],
      application: 'Provides reliable high-cranking cold amps, deep discharge cycle resistance, and long service life for commercial vehicles and ESS.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Auto Mobile"
      breadcrumbText="Auto Mobile"
      headerImage={imgCargoTrucks}
      filterLabel={`Filter by Auto Mobile Category (${autoList.length} Categories):`}
      allFilterLabel={`All Auto Mobile Products (${autoList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing & Engineering Standard:"
      tagsLabel="Core Materials & Technical Components:"
      highlightLabel="Application & Global Utility:"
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
