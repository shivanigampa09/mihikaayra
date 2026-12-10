import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/spices_exports_banner.webp';
import blackPepperImg from '../assets/images/black-pepper.webp';
import cinnamonImg from '../assets/images/cinnamon.webp';
import clovesImg from '../assets/images/cloves.webp';
import corianderSeedsImg from '../assets/images/coriander-seeds.webp';
import cuminSeedsImg from '../assets/images/cumin-seeds.webp';
import greenCardamomImg from '../assets/images/green-cardamom.webp';
import kuraKaramImg from '../assets/images/kura-karam.webp';
import nallaKaramImg from '../assets/images/nalla-karam.webp';
import rasamPowderImg from '../assets/images/rasam-powder.webp';
import redChilliPowderImg from '../assets/images/red-chilli-powder.webp';
import redChillisImg from '../assets/images/red-chillies.webp';
import sambarPowderImg from '../assets/images/sambar-powder.webp';
import teaPowderImg from '../assets/images/tea-powder.webp';
import toorDalImg from '../assets/images/toor-dal-karam.webp';
import turmericImg from '../assets/images/turmeric.webp';
import turmericPowderImg from '../assets/images/turmeric-powder.webp';

import galleryAromaCollection from '../assets/images/spices_gallery_aroma_collection.webp';
import galleryWholeGround from '../assets/images/spices_gallery_whole_ground.webp';
import galleryBurlapExport from '../assets/images/spices_gallery_burlap_export.webp';
import galleryIndianNatural from '../assets/images/spices_gallery_indian_natural.webp';

const SPICES_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of spices and spice powders are available in India?',
    paragraphs: [
      'India offers a wide range of whole spices and ground spice powders, including Red Chilli, Turmeric, Coriander, Cumin, Black Pepper, Cardamom, Cloves, Cinnamon, Fennel, Mustard, Fenugreek, Ginger, Garlic and various blended spice powders. These products are available in different grades, varieties and packaging options for domestic and international markets.',
    ],
  },
  {
    question: '2. Which are the major spice-producing regions in India?',
    paragraphs: [
      'India has several important spice-producing regions, including Andhra Pradesh, Telangana, Kerala, Karnataka, Tamil Nadu, Rajasthan, Gujarat, Maharashtra and Madhya Pradesh. These regions are known for producing different varieties of chilli, turmeric, pepper, cardamom, cumin, coriander and other spices.',
    ],
  },
  {
    question: '3. What are the major applications of spices and spice powders?',
    paragraphs: [
      'Spices and spice powders are widely used in food processing, restaurants, hotels, food manufacturing, seasoning production, ready-to-eat foods, sauces, snacks, meat processing and traditional cooking. They are essential ingredients in various cuisines and food products worldwide.',
    ],
  },
  {
    question: '4. Does India export spices and spice powders to international markets?',
    paragraphs: [
      "Yes. India is one of the world's leading spice-producing and exporting countries. Indian exporters supply whole spices, ground spice powders, seasoning blends and processed spice products to international markets, including the USA, UAE, Saudi Arabia, Europe, Africa and Asia.",
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing spices?',
    paragraphs: [
      'International buyers should consider spice variety, origin, grade, colour, aroma, flavour, moisture content, purity, processing method, mesh size, packaging and pricing. Buyers should also verify laboratory test reports, pesticide residue levels, microbial safety, quality certifications and applicable destination-country import regulations.',
    ],
  },
  {
    question: '6. Which spices and spice powders have strong demand in international markets?',
    paragraphs: [
      'Red Chilli, Turmeric, Coriander, Cumin, Black Pepper, Cardamom, Cloves, Cinnamon, Ginger Powder, Garlic Powder, Chilli Powder and blended spice mixes have demand across international markets. Demand varies according to regional food preferences, food manufacturing requirements and market trends.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global spices industry?',
    paragraphs: [
      'The global spices industry offers significant opportunities through organic spices, premium spice powders, ready-to-use seasoning blends, customized spice mixes, dehydrated ingredients, private-label packaging and value-added spice products. Growing global demand for diverse flavours and authentic food ingredients creates opportunities for international sourcing, bulk trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Whole Spices',
    items: ['Black Pepper', 'White Pepper', 'Green Cardamom', 'Black Cardamom', 'Cloves', 'Cinnamon', 'Cumin Seeds', 'Coriander Seeds', 'Fennel Seeds', 'Fenugreek Seeds', 'Mustard Seeds', 'Star Anise', 'Nutmeg', 'Mace', 'Bay Leaves'],
  },
  {
    title: 'Chilli Products',
    items: ['Whole Red Chillies', 'Guntur Red Chillies', 'Byadgi Chillies', 'Teja Red Chillies', 'Kashmiri Red Chillies', 'Red Chilli Powder', 'Chilli Flakes', 'Chilli Seeds'],
  },
  {
    title: 'Spice Powders',
    items: ['Turmeric Powder', 'Red Chilli Powder', 'Coriander Powder', 'Cumin Powder', 'Black Pepper Powder', 'Ginger Powder', 'Garlic Powder', 'Onion Powder', 'Cinnamon Powder', 'Cardamom Powder', 'Clove Powder', 'Fennel Powder', 'Fenugreek Powder'],
  },
  {
    title: 'Traditional Indian Masala Powders',
    items: ['Garam Masala', 'Chicken Masala', 'Mutton Masala', 'Fish Masala', 'Biryani Masala', 'Sambar Powder', 'Rasam Powder', 'Curry Masala', 'Chaat Masala', 'Pav Bhaji Masala', 'Tandoori Masala', 'Kitchen King Masala'],
  },
  {
    title: 'Herbal & Natural Powders',
    items: ['Amla Powder', 'Neem Powder', 'Moringa Powder', 'Ashwagandha Powder', 'Tulsi Powder', 'Hibiscus Powder', 'Aloe Vera Powder', 'Shikakai Powder', 'Reetha Powder'],
  },
  {
    title: 'Seed & Specialty Powders',
    items: ['Sesame Seed Powder', 'Flaxseed Powder', 'Mustard Powder', 'Pumpkin Seed Powder', 'Sunflower Seed Powder', 'Chia Seed Powder', 'Fenugreek Powder'],
  },
  {
    title: 'Dehydrated Vegetable Powders',
    items: ['Onion Powder', 'Garlic Powder', 'Tomato Powder', 'Beetroot Powder', 'Carrot Powder', 'Spinach Powder', 'Curry Leaf Powder', 'Drumstick Leaf Powder'],
  },
  {
    title: 'Organic Spice Products',
    items: ['Organic Turmeric Powder', 'Organic Chilli Powder', 'Organic Black Pepper', 'Organic Coriander Powder', 'Organic Cumin Seeds', 'Organic Cardamom', 'Organic Ginger Powder'],
  },
  {
    title: 'Spice Blends & Seasonings',
    items: ['BBQ Seasoning', 'Peri Peri Seasoning', 'Pizza Seasoning', 'Pasta Seasoning', 'Italian Seasoning', 'Lemon Pepper Seasoning', 'Mixed Herb Seasoning', 'Tandoori Spice Mix'],
  },
  {
    title: 'Food Processing Ingredients',
    items: ['Paprika Powder', 'Dehydrated Garlic', 'Dehydrated Onion', 'Ginger Paste', 'Garlic Paste', 'Tamarind Powder', 'Curry Powder', 'Natural Food Seasonings'],
  },
  {
    title: 'Traditional Indian Powders',
    items: ['Sambar Powder', 'Rasam Powder', 'Idli Podi', 'Dosa Podi', 'Curry Leaf Podi', 'Peanut Chutney Powder', 'Garlic Podi', 'Karam Podi'],
  },
  {
    title: 'Bulk & Wholesale Spice Products',
    items: ['Bulk Whole Spices', 'Bulk Spice Powders', 'Industrial Spice Blends', 'Custom Masala Blends', 'Private Label Spice Products', 'Retail Spice Packaging', 'Export-Quality Spice Packs'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryAromaCollection, caption: 'Whole & Cool-Ground Spices — Aroma of India Collection' },
  { src: galleryWholeGround, caption: 'Turmeric, Red Chilli, Cumin, Cardamom & Pepper Exports' },
  { src: galleryBurlapExport, caption: 'Export-Ready Indian Whole Spices & Custom Spice Blends' },
  { src: galleryIndianNatural, caption: '100% Natural Preservative-Free Spices & Powders' },
];

interface PodiItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
  keyHighlights: string[];
}

export const PodiesPage: React.FC = () => {
  const podiesList: PodiItem[] = [
    {
      id: "nalla-karam",
      name: "Nalla Karam Powder",
      image: nallaKaramImg,
      manufacturingProcess: "Premium-quality dry red chillies, coriander seeds, cumin seeds, garlic cloves, tamarind, urad dal, chana dal, salt, asafoetida (hing), curry leaves, and edible oil are carefully selected. The dals, spices, and red chillies are individually slow-roasted on medium heat to release their authentic essential oils and aromatic profile. The roasted ingredients are allowed to cool before being coarse-ground in traditional stainless steel pulverizers along with garlic and tamarind. The resulting aromatic Nalla Karam Powder is uniformly blended under strict hygienic standards, tested for moisture and shelf-life quality, and vacuum-sealed in aroma-lock food-grade foil pouches.",
      ingredients: [
        "Dry Red Chillies",
        "Coriander Seeds",
        "Cumin Seeds",
        "Garlic Cloves",
        "Tamarind",
        "Urad Dal",
        "Chana Dal",
        "Salt",
        "Asafoetida (Hing)",
        "Curry Leaves",
        "Edible Oil"
      ],
      purposeOfIngredients: "Dry red chillies provide the dark, rich spice and heat. Urad dal and chana dal create a nuttiness and textured body. Garlic and tamarind lend a deep tangy-savory profile. Coriander and cumin seeds add warm digestive aromatics. Asafoetida (hing) and curry leaves enhance digestion and aroma. Edible oil aids roasting and preserves essential volatile oils.",
      keyHighlights: [
        "Traditional Andhra recipe",
        "Coarse stone-ground style texture",
        "Rich in digestion-boosting spices",
        "Vacuum nitrogen-packed export grade"
      ]
    },
    {
      id: "tea-powder",
      name: "Tea Powder",
      image: teaPowderImg,
      manufacturingProcess: "Fresh CTC and orthodox tea leaves from high-altitude Assam and Darjeeling estates are handpicked and processed through controlled withered, CTC (Crush, Tear, Curl), and fermentation stages. The tea grains are dried in hot-air ovens, sifted into uniform grades, and expertly blended to produce a robust liquor with a deep amber color and full-bodied malt flavor. Quality inspection checks moisture content, liquor strength, and pesticide residue standards before sealing in multi-layer barrier export aluminum pouches.",
      ingredients: ["100% Pure Black Tea Leaves (CTC & Orthodox Leaf Grades)"],
      purposeOfIngredients: "High-grade CTC tea leaves deliver a strong malt flavor, rich copper-gold liquor, and invigorating natural caffeine, while orthodox leaf cuts contribute floral aromatics and refined astringency.",
      keyHighlights: [
        "Single-origin Assam & Darjeeling blend",
        "Rich in natural antioxidants",
        "High-caffeine morning brew",
        "Extended export barrier foil packaging"
      ]
    },
    {
      id: "turmeric-powder",
      name: "Turmeric Powder",
      image: turmericPowderImg,
      manufacturingProcess: "Sun-dried organic Lakadong and Salem turmeric finger rhizomes with high natural curcumin content are hand-sorted and thoroughly cleaned of surface soil. The rhizomes are steam-sterilized and finely pulverized using cool-grinding technology to preserve volatile oils and vibrant yellow pigments. The powder undergoes stringent microbiological testing and heavy metal clearance before being packed in light-proof food-grade pouches.",
      ingredients: ["100% Pure Turmeric Finger Rhizomes (High Curcumin Grade)"],
      purposeOfIngredients: "Pure turmeric provides intense natural golden color, potent antioxidant and anti-inflammatory properties (curcumin), and an earthy aromatic warm flavor essential for culinary and wellness applications.",
      keyHighlights: [
        "High 5%+ natural curcumin content",
        "Steam sterilized & pesticide-free",
        "Vibrant natural golden color",
        "Certified USFDA & FSSAI export quality"
      ]
    },
    {
      id: "toordal-karam",
      name: "Toor Dal Karam (Kandi Podi)",
      image: toorDalImg,
      manufacturingProcess: "High-quality Toor Dal (split pigeon peas), Bengal gram (chana dal), dry red chillies, cumin seeds, garlic cloves, salt, asafoetida (hing), and ghee/edible oil are selected. The dals are dry-roasted until light golden and fragrant. Dry red chillies, cumin, and hing are lightly toasted. The ingredients are cooled and ground into a savory coarse powder, then blended with salt and roasted garlic for authentic South Indian flavor.",
      ingredients: [
        "Toor Dal (Split Pigeon Peas)",
        "Chana Dal",
        "Dry Red Chillies",
        "Cumin Seeds",
        "Garlic Cloves",
        "Salt",
        "Asafoetida (Hing)",
        "Edible Oil / Pure Ghee"
      ],
      purposeOfIngredients: "Toor dal and chana dal form a protein-rich, nutty legume base. Dry red chillies deliver moderate heat. Cumin and hing improve digestion and impart traditional gunpowder fragrance. Garlic and salt enhance flavor profile.",
      keyHighlights: [
        "High plant-protein content",
        "Traditional Gunpowder rice blend",
        "Low-fat roasted preparation",
        "Sealed in moisture-lock export pouches"
      ]
    },
    {
      id: "sambar-powder",
      name: "Sambar Powder",
      image: sambarPowderImg,
      manufacturingProcess: "A traditional blend of coriander seeds, cumin seeds, fenugreek seeds, mustard seeds, dry red chillies, chana dal, urad dal, black pepper, turmeric powder, and curry leaves are selectively sourced. Each spice and pulse is roasted individually at precise temperatures to develop aroma without charring. The blend is ground to a fine uniform powder, cooled, and packaged in airtight foil-laminated pouches.",
      ingredients: [
        "Coriander Seeds",
        "Cumin Seeds",
        "Dry Red Chillies",
        "Fenugreek Seeds",
        "Toor Dal",
        "Chana Dal",
        "Urad Dal",
        "Black Pepper",
        "Turmeric Powder",
        "Mustard Seeds",
        "Asafoetida (Hing)",
        "Curry Leaves"
      ],
      purposeOfIngredients: "Coriander seeds form the aromatic thickening body. Red chillies add warmth and color. Fenugreek seeds impart signature sambar bitterness and aroma. Pulses add thickness to the lentil broth. Black pepper and cumin boost digestion and flavor depth.",
      keyHighlights: [
        "Authentic South Indian hotel-style recipe",
        "Multi-spice digestive matrix",
        "100% natural without artificial colors",
        "Long-lasting aroma barrier packaging"
      ]
    },
    {
      id: "rasam-powder",
      name: "Rasam Powder",
      image: rasamPowderImg,
      manufacturingProcess: "Black peppercorns, cumin seeds, coriander seeds, dry red chillies, toor dal, turmeric powder, and curry leaves are harvested and sun-cured. The peppercorns and cumin seeds are toasted until fragrant. All ingredients are pulverized into a medium-coarse aromatic powder that yields a clear, spicy, comforting soup when boiled with tamarind and tomatoes.",
      ingredients: [
        "Black Peppercorns",
        "Cumin Seeds",
        "Coriander Seeds",
        "Dry Red Chillies",
        "Toor Dal",
        "Turmeric Powder",
        "Asafoetida (Hing)",
        "Curry Leaves"
      ],
      purposeOfIngredients: "Black pepper and cumin provide invigorating warmth and cold-relieving essential oils. Coriander adds citrusy notes. Toor dal gives subtle body. Turmeric and curry leaves provide natural immunity boosters.",
      keyHighlights: [
        "High black pepper digestive content",
        "Soothing herbal soup seasoning",
        "Zero MSG or flow agents",
        "Premium export grade nitrogen-flushed pouch"
      ]
    },
    {
      id: "kura-karam",
      name: "Kura Karam Powder",
      image: kuraKaramImg,
      manufacturingProcess: "Sun-dried Guntur & Byadgi red chillies, coriander seeds, cumin seeds, garlic cloves, fenugreek seeds, mustard seeds, turmeric powder, and salt are carefully measured. The spices are gently roasted to release volatile oils and pounded or ground into an all-purpose curry spice blend. The powder is tested for heat unit (SHU) consistency and sealed in heavy-duty food-grade pouches.",
      ingredients: [
        "Guntur Red Chillies",
        "Byadgi Red Chillies",
        "Coriander Seeds",
        "Cumin Seeds",
        "Garlic Cloves",
        "Fenugreek Seeds",
        "Mustard Seeds",
        "Turmeric Powder",
        "Salt"
      ],
      purposeOfIngredients: "Dual red chilli blend provides rich red color and balanced heat. Coriander and cumin create a versatile curry base. Garlic and fenugreek add depth and richness to vegetable and meat curries.",
      keyHighlights: [
        "All-purpose Andhra curry spice mix",
        "Rich red color from natural Byadgi chillies",
        "Perfect balance of heat and flavor",
        "Export certified for global kitchens"
      ]
    },
    {
      id: "red-chillies",
      name: "Red Chillies",
      image: redChillisImg,
      manufacturingProcess: "Sun-dried premium Guntur 334 & Sannam S4 dry red chillies harvested from fertile fields. Stems are manually removed or retained based on export specifications. The chillies undergo machine cleaning, sorting, capsaicin testing for pungency SHU levels, and moisture checking before being packed in press-packed compressed bales or air-tight barrier export bags.",
      ingredients: ["100% Whole Dry Red Chillies (Guntur Sannam / 334 Grade)"],
      purposeOfIngredients: "Provides authentic Indian fiery heat, vibrant red color, and characteristic pungent aroma to global curries, pastes, and spice extracts.",
      keyHighlights: [
        "High SHU pungency rating",
        "Sun-cured with intense natural color",
        "Steam-sterilized for international markets",
        "Export quality stem-cut & stemless grades"
      ]
    },
    {
      id: "turmeric-rhizomes",
      name: "Turmeric",
      image: turmericImg,
      manufacturingProcess: "Organic Salem & Nizamabad raw turmeric rhizomes are boiled, sun-dried, and machine polished to achieve a clean golden sheen. The rhizomes are graded by size and curcumin concentration before undergoing microbiological inspection and export packing.",
      ingredients: ["100% Natural Dried Turmeric Finger Rhizomes"],
      purposeOfIngredients: "Delivers essential curcumin anti-inflammatory antioxidants, vibrant yellow color, and warm earthy flavor profile to food processing, pharmaceuticals, and dyes.",
      keyHighlights: [
        "High natural Curcumin (3.5% - 5.5%)",
        "Double polished smooth fingers",
        "Aflatoxin-free export certified",
        "Long shelf-life vacuum bulk packaging"
      ]
    },
    {
      id: "black-pepper",
      name: "Black Pepper",
      image: blackPepperImg,
      manufacturingProcess: "High-altitude Malabar coast green pepper berries are handpicked at peak maturity, sun-cured until deeply wrinkled and dark black. Machine winnowed and spiral gravity separated to select bold 4mm+ TGSEB (Tellicherry Garbled Special Extra Bold) berries packed in multi-wall kraft paper export sacks.",
      ingredients: ["100% Whole Black Peppercorns"],
      purposeOfIngredients: "Offers sharp piperine heat, woody complex aroma, and strong preservative & digestive benefits for global culinary seasoning.",
      keyHighlights: [
        "Bold TGSEB grade peppercorns",
        "High essential oil & piperine content",
        "Zero artificial additives or washes",
        "USFDA & EU phytosanitary compliant"
      ]
    },
    {
      id: "cloves",
      name: "Cloves",
      image: clovesImg,
      manufacturingProcess: "Whole un-opened flower buds of Syzygium aromaticum trees are hand-harvested, sun-cured on clean mats, and manually sorted to eliminate headless or mother cloves. The handpicked bold cloves are sealed in moisture-proof barrier pouches.",
      ingredients: ["100% Pure Whole Cloves"],
      purposeOfIngredients: "Rich in eugenol essential oil delivering sweet warm pungent spice notes for spice blends, baking, beverages, and oral care.",
      keyHighlights: [
        "Handpicked bold head-intact cloves",
        "High natural eugenol essential oil content",
        "Intense spicy aroma & flavor profile",
        "Moisture-proof aroma-seal packaging"
      ]
    },
    {
      id: "green-cardamom",
      name: "Green Cardamom",
      image: greenCardamomImg,
      manufacturingProcess: "Hand-plucked 8mm+ extra bold green cardamom pods from the Western Ghats of Idukki. Processed in eco-friendly electric curing houses to lock in vivid emerald color and volatile essential oils, followed by color sorting and vacuum packing.",
      ingredients: ["100% Pure Whole Green Cardamom Pods"],
      purposeOfIngredients: "Known as the Queen of Spices, provides refreshing camphor-citrus sweet fragrance and intense floral notes to desserts, teas, and savory dishes.",
      keyHighlights: [
        "8mm+ Extra Bold green pods",
        "Electric-cured emerald color lock",
        "Rich cineole essential oil aroma",
        "Export grade nitrogen-sealed bags"
      ]
    },
    {
      id: "cinnamon",
      name: "Cinnamon",
      image: cinnamonImg,
      manufacturingProcess: "Inner bark of Ceylon cinnamon trees is peeled in delicate thin layers, naturally dried in shade where it curls into tight quills. Graded by thickness and length, inspected for low coumarin levels, and bundled for export.",
      ingredients: ["100% Natural Ceylon Cinnamon Quill Bark"],
      purposeOfIngredients: "Provides delicate sweet woody aroma with ultra-low coumarin, making it safe and prized for everyday wellness, teas, and gourmet cuisine.",
      keyHighlights: [
        "True Ceylon soft quill bark",
        "Ultra-low natural coumarin content",
        "Delicate sweet woody aroma",
        "Aroma-preserving foil casing"
      ]
    },
    {
      id: "cumin-seeds",
      name: "Cumin Seeds",
      image: cuminSeedsImg,
      manufacturingProcess: "Premium Cuminum cyminum seeds harvested from Gujarat & Rajasthan. Sortex cleaned through optical color sorters and seed cleaners to ensure 99.5% purity with zero dust or chaff before sealing.",
      ingredients: ["100% Whole Cumin Seeds (Sortex Cleaned)"],
      purposeOfIngredients: "Imparts nutty warm earthy aroma, thymol digestive properties, and essential flavor base to curry powders and tempering.",
      keyHighlights: [
        "99.5% Sortex machine cleaned purity",
        "High natural thymol aromatic oil",
        "Un-bleached natural brown seed",
        "Export standard moisture-proof bags"
      ]
    },
    {
      id: "coriander-seeds",
      name: "Coriander Seeds",
      image: corianderSeedsImg,
      manufacturingProcess: "Sun-cured golden yellow coriander seeds gathered from Madhya Pradesh. Machine sieved, destoned, and sortex cleaned to preserve essential linalool oils before export shipment.",
      ingredients: ["100% Whole Coriander Seeds"],
      purposeOfIngredients: "Delivers sweet citrusy nutty undertones, acts as thickener when ground, and supports healthy digestion.",
      keyHighlights: [
        "Golden yellow bold seeds",
        "High linalool citrus aromatic oil",
        "Sortex cleaned zero-dust grade",
        "Bulk export packaging available"
      ]
    },
    {
      id: "red-chilli-powder",
      name: "Red Chilli Powder",
      image: redChilliPowderImg,
      manufacturingProcess: "De-stemmed Guntur dry red chillies are slow cool-ground in stainless steel hammer mills to prevent heat degradation of color and pungency. Sifted through fine mesh and vacuum nitrogen packed.",
      ingredients: ["100% Pure Guntur Red Chillies"],
      purposeOfIngredients: "Gives rich natural red color and sharp fiery heat to curries, gravies, marinades, and seasonings without added oil or dyes.",
      keyHighlights: [
        "100% pure cool-ground chilli powder",
        "Zero artificial color or Sudan red dye",
        "Vibrant natural ASTA color & SHU heat",
        "Export barrier foil nitrogen pouch"
      ]
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Powders & Spices"
      breadcrumbText="Powders & Spices"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Spices and Powders Exports — Authentic Indian Spices for Global Markets"
      filterLabel={`Filter by Spice Variety (${podiesList.length} Items):`}
      allFilterLabel={`All Spices & Powders (${podiesList.length})`}
      processLabel="Manufacturing Process:"
      tagsLabel="Ingredients:"
      highlightLabel="Purpose of Ingredients:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Spices & Spice Powders"
            items={SPICES_FAQS}
          />
          <SectorExportRangeSection
            title="Spices & Powder Export Products"
            subtitle="Complete range of whole Indian spices, chilli varieties, cool-ground spice powders, masalas, herbal powders, and seasonings"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Whole Spices, Cool-Ground Powders, Blended Masalas & Export Packaging"
          images={MORE_IMAGES}
        />
      }
      items={podiesList.map((podi) => ({
        id: podi.id,
        name: podi.name,
        image: podi.image,
        process: podi.manufacturingProcess,
        tags: podi.ingredients,
        highlightText: podi.purposeOfIngredients,
        keyHighlights: podi.keyHighlights,
      }))}
    />
  );
};
