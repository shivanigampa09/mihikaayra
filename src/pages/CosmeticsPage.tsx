import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/cosmetics_exports_banner.webp';
import aloeveraGelImg from '../assets/images/aloevera_gel.webp';
import conditionerImg from '../assets/images/conditioners_1.webp';
import essentialOilsImg from '../assets/images/essential_oils.webp';
import faceCreamImg from '../assets/images/face_cream.webp';
import faceWashImg from '../assets/images/face_wash.webp';
import hairOilImg from '../assets/images/hair_oil.webp';
import herbalShampooImg from '../assets/images/herbal_shampoo.webp';
import neemFaceWashImg from '../assets/images/neem_face_wash.webp';
import roseWaterImg from '../assets/images/rose_water.webp';
import shampooImg from '../assets/images/shampoo.webp';
import imgHerbalFacePack from '../assets/images/herbal_face_pack_1785758334205.webp';
import imgScrubs from '../assets/images/scrubs_1785758347691.webp';
import imgLipBalm from '../assets/images/lip_balm_1785758280597.webp';
import imgBodyLotion from '../assets/images/body_lotion_1785758298702.webp';
import imgSunscreen from '../assets/images/sunscreen_1785758267808.webp';
import imgHerbalSoaps from '../assets/images/herbal_soaps_product_1786092692549.webp';

import gallerySerumsOils from '../assets/images/cosmetics_gallery_serums_oils.webp';
import galleryManufacturing from '../assets/images/cosmetics_gallery_manufacturing.webp';
import galleryAyurvedicRange from '../assets/images/cosmetics_gallery_ayurvedic_range.webp';
import galleryNaturalSkincare from '../assets/images/cosmetics_gallery_natural_skincare.webp';

interface CosmeticItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
}

const COSMETICS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of herbal cosmetic products are available in India?',
    paragraphs: [
      'India offers a wide range of herbal and natural cosmetic products, including herbal skincare creams, face washes, shampoos, conditioners, hair oils, body lotions, soaps, face masks, herbal serums, essential oils and natural beauty products. These products are developed using plant-based ingredients and traditional herbal formulations.',
    ],
  },
  {
    question: '2. Which are the major herbal cosmetic ingredients used in India?',
    paragraphs: [
      'India is known for its traditional herbal ingredients, including Aloe Vera, Neem, Turmeric, Sandalwood, Amla, Tulsi, Rose, Ashwagandha, Hibiscus, Coconut Oil and various botanical extracts. These ingredients are widely used in skincare, haircare and personal care formulations.',
    ],
  },
  {
    question: '3. What are the major applications of herbal cosmetic products?',
    paragraphs: [
      'Herbal cosmetics are used in skincare, haircare, personal hygiene, body care, beauty treatments and personal grooming. They are widely used in beauty salons, wellness centres, spas, retail stores and personal care product ranges.',
    ],
  },
  {
    question: '4. Does India export herbal cosmetics to international markets?',
    paragraphs: [
      'Yes. India exports a variety of herbal cosmetics, natural skincare products, haircare products, botanical extracts and personal care formulations to international markets. Indian manufacturers and exporters serve buyers across the Middle East, Europe, North America, Africa and Asia, subject to applicable destination-country regulations.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing herbal cosmetics?',
    paragraphs: [
      'International buyers should consider product ingredients, formulation, product quality, safety assessments, manufacturing standards, shelf life, packaging, labeling, certifications and regulatory compliance. Buyers should also review product samples, technical specifications and applicable import requirements before confirming bulk orders.',
    ],
  },
  {
    question: '6. Which herbal cosmetic products have strong demand in international markets?',
    paragraphs: [
      'Herbal shampoos, natural soaps, Aloe Vera skincare products, herbal hair oils, botanical face creams, natural body lotions, herbal face masks, essential oils and plant-based personal care products have demand across international markets. Demand varies according to consumer preferences, beauty trends and regional market requirements.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global herbal cosmetics industry?',
    paragraphs: [
      'The global herbal cosmetics industry offers significant opportunities through plant-based skincare, organic beauty products, natural haircare, botanical extracts, sustainable packaging, Ayurvedic-inspired formulations and eco-friendly personal care products. Growing consumer interest in natural beauty solutions creates opportunities for international sourcing, private-label manufacturing, wholesale trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Herbal Skin Care Products',
    items: ['Aloe Vera Gel', 'Herbal Face Cream', 'Natural Moisturizers', 'Herbal Face Wash', 'Herbal Cleansers', 'Natural Sunscreen', 'Herbal Face Masks'],
  },
  {
    title: 'Herbal Hair Care Products',
    items: ['Herbal Hair Oil', 'Amla Hair Oil', 'Bhringraj Hair Oil', 'Herbal Shampoo', 'Herbal Conditioner', 'Herbal Hair Masks', 'Natural Hair Serum'],
  },
  {
    title: 'Herbal Beauty Products',
    items: ['Herbal Face Serums', 'Natural Beauty Creams', 'Herbal Night Creams', 'Herbal Day Creams', 'Natural Skin Toners', 'Herbal Scrubs', 'Herbal Beauty Kits'],
  },
  {
    title: 'Ayurvedic Products',
    items: ['Ayurvedic Skin Care Oils', 'Herbal Massage Oils', 'Ayurvedic Face Packs', 'Herbal Bath Powders', 'Ayurvedic Hair Care Products', 'Natural Body Oils'],
  },
  {
    title: 'Natural Bath & Body Products',
    items: ['Herbal Soaps', 'Handmade Soaps', 'Natural Body Wash', 'Herbal Body Lotions', 'Body Scrubs', 'Bath Salts', 'Natural Body Butters'],
  },
  {
    title: 'Herbal Ingredients & Extracts',
    items: ['Aloe Vera Extract', 'Neem Extract', 'Amla Extract', 'Turmeric Extract', 'Sandalwood Extract', 'Tulsi Extract', 'Rose Extract', 'Hibiscus Extract'],
  },
  {
    title: 'Essential Oils',
    items: ['Lavender Oil', 'Tea Tree Oil', 'Peppermint Oil', 'Eucalyptus Oil', 'Rosemary Oil', 'Lemongrass Oil', 'Sandalwood Oil'],
  },
  {
    title: 'Natural Makeup & Beauty Products',
    items: ['Herbal Lip Balms', 'Natural Lipsticks', 'Herbal Kajal', 'Natural Face Powders', 'Herbal Foundation', 'Natural Makeup Removers'],
  },
  {
    title: 'Herbal Oral Care Products',
    items: ['Herbal Toothpaste', 'Neem Toothpaste', 'Herbal Mouthwash', 'Natural Tooth Powder', 'Herbal Dental Care Products'],
  },
  {
    title: 'Organic & Eco-Friendly Cosmetics',
    items: ['Organic Skin Care Products', 'Organic Hair Care Products', 'Vegan Cosmetics', 'Cruelty-Free Beauty Products', 'Chemical-Free Formulations', 'Eco-Friendly Beauty Products'],
  },
  {
    title: 'Herbal Personal Care Products',
    items: ['Natural Deodorants', 'Herbal Hand Wash', 'Herbal Sanitizers', 'Natural Foot Creams', 'Herbal Talcum Powder', 'Natural Feminine Hygiene Products'],
  },
  {
    title: 'Herbal Cosmetic Raw Materials',
    items: ['Aloe Vera Powder', 'Neem Powder', 'Amla Powder', 'Shikakai Powder', 'Reetha Powder', 'Multani Mitti', 'Rose Petal Powder', 'Herbal Cosmetic Blends'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: gallerySerumsOils, caption: 'Botanical Serums, Essential Oils & Handmade Soaps' },
  { src: galleryManufacturing, caption: 'Certified GMP Herbal Cosmetics Manufacturing Line' },
  { src: galleryAyurvedicRange, caption: 'Ayurvedic Aloe Vera, Turmeric, Neem & Amla Range' },
  { src: galleryNaturalSkincare, caption: 'Natural Cleansers, Night Creams & Herbal Hair Oils' },
];

export const CosmeticsPage: React.FC = () => {
  const cosmeticsList: CosmeticItem[] = [
    {
      id: 'herbal-soaps',
      name: 'Herbal Soaps',
      image: imgHerbalSoaps,
      manufacturingProcess: 'Cold-process saponification blending pure coconut oil, neem extract, turmeric, and essential oils. Cured naturally for 30 days to retain glycerin and skin-nourishing botanical enzymes.',
      ingredients: ['Pure Virgin Coconut Oil', 'Neem Leaf Extract', 'Raw Turmeric', 'Tulsi Extract', 'Glycerin', 'Sandalwood Essential Oil'],
      purposeOfIngredients: 'Neem and turmeric provide natural antibacterial protection, coconut oil deeply moisturizes, and sandalwood calms skin irritation and blemishes.'
    },
    {
      id: 'herbal-shampoo',
      name: 'Organic Herbal Shampoo',
      image: herbalShampooImg,
      manufacturingProcess: 'Traditional aqueous decoction of organic Reetha (soapnut), Shikakai, Amla, and Bhringraj boiled at low temperatures, filtered, and preserved with natural plant-derived surfactants.',
      ingredients: ['Reetha (Soapnut)', 'Shikakai', 'Amla (Indian Gooseberry)', 'Bhringraj', 'Aloe Vera Extract', 'Purified Water'],
      purposeOfIngredients: 'Reetha creates rich gentle lather without stripping scalp oils, Shikakai detangles, Amla promotes dark hair shine, and Bhringraj strengthens hair roots.'
    },
    {
      id: 'hair-oil',
      name: 'Hair Oil & Pure Virgin Coconut Oil',
      image: hairOilImg,
      manufacturingProcess: 'Cold-pressed virgin coconut oil extracted from fresh coconut milk and slow-infused with 18 active herbs over low heat for 72 hours.',
      ingredients: ['100% Pure Cold-Pressed Virgin Coconut Oil', 'Bhringraj', 'Brahmi', 'Curry Leaves', 'Fenugreek Seeds', 'Hibiscus Petals'],
      purposeOfIngredients: 'Deeply nourishes hair follicles, prevents premature greying, controls scalp dryness, and promotes thick healthy hair growth.'
    },
    {
      id: 'hair-conditioner',
      name: 'Herbal Hair Conditioner',
      image: conditionerImg,
      manufacturingProcess: 'Lightweight botanical oil emulsion blending cold-pressed Argan oil, Jojoba oil, and Vitamin E with steam-distilled lavender oil and aloe juice.',
      ingredients: ['Moroccan Argan Oil', 'Jojoba Seed Oil', 'Vitamin E (Tocopherol)', 'Aloe Vera Base', 'Lavender Essential Oil'],
      purposeOfIngredients: 'Tames frizz, seals split ends, detangles hair effortlessly, and adds non-greasy weightless shine while shielding hair from heat damage.'
    },
    {
      id: 'face-wash',
      name: 'Herbal Deep Cleansing Face Wash',
      image: faceWashImg,
      manufacturingProcess: 'Soap-free gel formulation incorporating cold-pressed Tea Tree oil, fresh Neem gel, and Salicylic acid derived from Willow bark.',
      ingredients: ['Organic Neem Extract', 'Australian Tea Tree Essential Oil', 'Willow Bark (Natural Salicylic Acid)', 'Aloe Vera Juice'],
      purposeOfIngredients: 'Cleanses deep pores, combats acne-causing bacteria, balances sebum oil production, and leaves skin refreshed without tightness.'
    },
    {
      id: 'neem-face-wash',
      name: 'Pure Neem Purifying Face Wash',
      image: neemFaceWashImg,
      manufacturingProcess: 'Concentrated organic neem leaf distillate combined with raw aloe vera and tulsi extract to combat deep skin impurities and breakout acne.',
      ingredients: ['100% Organic Neem Extract', 'Tulsi Extract', 'Aloe Vera Leaf Juice', 'Tea Tree Essential Oil'],
      purposeOfIngredients: 'Purifies clogged skin pores, controls excess sebum oiliness, soothes active acne redness, and gives clear skin texture.'
    },
    {
      id: 'face-cream',
      name: 'Herbal Radiant Face Cream',
      image: faceCreamImg,
      manufacturingProcess: 'Emulsified whip of pure Kashmiri Kumkumadi Saffron, Sandalwood butter, and Shea butter emulsified with floral hydrosols.',
      ingredients: ['Kashmiri Saffron (Kumkumadi)', 'Pure Sandalwood Extract', 'Shea Butter', 'Almond Oil', 'Rose Water'],
      purposeOfIngredients: 'Brightens hyperpigmentation, smooths fine lines, evens out skin tone, and restores natural glowing complexions.'
    },
    {
      id: 'aloe-vera-gel',
      name: 'Pure Organic Aloe Vera Gel',
      image: aloeveraGelImg,
      manufacturingProcess: 'Cold-pressed extraction from the inner fillets of mature Aloe Barbadensis plants, triple-filtered for purity and set with natural seaweed thickeners.',
      ingredients: ['99% Pure Organic Aloe Vera Inner Leaf Gel', 'Seaweed Agar Extract', 'Vitamin C (Natural Preservative)'],
      purposeOfIngredients: 'Instantly cools and soothes irritated skin, reduces redness, treats minor burns, and acts as a lightweight primer for makeup.'
    },
    {
      id: 'essential-oils',
      name: 'Pure Steam-Distilled Essential Oils',
      image: essentialOilsImg,
      manufacturingProcess: 'Steam distillation of fresh aromatic plant parts (leaves, flowers, roots) to extract highly concentrated volatile oils, aged for olfactory maturity.',
      ingredients: ['Pure Steam-Distilled Essential Oils (Lavender, Peppermint, Eucalyptus, Tea Tree)'],
      purposeOfIngredients: 'Used in aromatherapy for stress relief, added to carrier oils for massage, or incorporated into DIY natural skincare remedies.'
    },
    {
      id: 'shampoo-pure',
      name: 'Herbal Nourishing Shampoo',
      image: shampooImg,
      manufacturingProcess: 'Enriched with wild amla and shikakai to thoroughly cleanse scalp impurities while maintaining natural moisture levels.',
      ingredients: ['Wild Amla Extract', 'Shikakai', 'Bhringraj', 'Coconut Cleansing Agent', 'Rosemary Oil'],
      purposeOfIngredients: 'Strengthens hair shafts, reduces hair fall, promotes glossy scalp hair volume, and prevents scalp itchiness.'
    },
    {
      id: 'rose-water',
      name: 'Pure Steam-Distilled Rose Water',
      image: roseWaterImg,
      manufacturingProcess: 'Hydro-distillation of fresh Damask rose petals, capturing both the aromatic essential oil and the water-soluble botanical compounds in a pure hydrosol.',
      ingredients: ['100% Pure Steam-Distilled Damask Rose Hydrosol'],
      purposeOfIngredients: 'Acts as a natural astringent to tone skin, balance pH levels, hydrate, and refresh the face throughout the day.'
    },
    {
      id: 'herbal-face-pack',
      name: 'Multani Mitti Herbal Face Pack',
      image: imgHerbalFacePack,
      manufacturingProcess: 'Sun-dried organic Multani Mitti (Fuller’s Earth) and herbs are micro-pulverized and sifted through fine mesh to create a smooth detoxifying powder base.',
      ingredients: ['100% Natural Multani Mitti (Fuller’s Earth)', 'Sandalwood Powder', 'Turmeric', 'Neem Powder', 'Orange Peel Powder'],
      purposeOfIngredients: 'Draws out deep impurities, absorbs excess skin oils, tightens pores, exfoliates dead skin cells, and leaves the face with a radiant clear glow.'
    },
    {
      id: 'scrubs',
      name: 'Natural Herbal Exfoliating Scrub',
      image: imgScrubs,
      manufacturingProcess: 'A blend of natural exfoliants like fine sugar or walnut shell powder suspended in rich, nourishing oils and botanical extracts.',
      ingredients: ['Finely Milled Walnut Shells', 'Brown Sugar', 'Cold-Pressed Olive Oil', 'Honey', 'Essential Oils'],
      purposeOfIngredients: 'Gently sloughs away dead, flaky skin, stimulates micro-circulation, and reveals a smoother, softer skin texture.'
    },
    {
      id: 'sunscreen',
      name: 'Herbal Mineral Sunscreen',
      image: imgSunscreen,
      manufacturingProcess: 'Non-nano Zinc Oxide physical mineral barrier blended with Raspberry seed oil and Aloe Vera for invisible white-cast-free protection.',
      ingredients: ['Non-Nano Zinc Oxide', 'Red Raspberry Seed Oil', 'Aloe Vera Leaf Gel', 'Carrot Seed Essential Oil'],
      purposeOfIngredients: 'Provides broad-spectrum UVA/UVB protection, blocks blue light, prevents premature photo-aging, and soothes UV redness.'
    },
    {
      id: 'lip-balm',
      name: 'Herbal Honey Lip Balm',
      image: imgLipBalm,
      manufacturingProcess: 'Hand-poured mix of unrefined Beeswax, organic Cocoa butter, Wild Honey, and natural Beetroot tint.',
      ingredients: ['Pure Unrefined Beeswax', 'Organic Cocoa Butter', 'Raw Wild Honey', 'Beetroot Extract Tint', 'Sweet Almond Oil'],
      purposeOfIngredients: 'Heals chapped dark lips, locks in soft moisture, and delivers a natural rosy tint without synthetic dyes.'
    },
    {
      id: 'body-lotion',
      name: 'Herbal Botanical Body Lotion',
      image: imgBodyLotion,
      manufacturingProcess: 'Whipped triple-butter formula combining Raw Cocoa, Shea, and Mango butter infused with cold-pressed Sweet Almond oil.',
      ingredients: ['Raw Cocoa Butter', 'Shea Butter', 'Sweet Almond Oil', 'Glycerin', 'Vanilla Bean Extract'],
      purposeOfIngredients: 'Restores skin barrier dryness, smooths rough elbows and knees, and infuses long-lasting sweet vanilla cocoa aroma.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Herbal Cosmetics"
      breadcrumbText="Herbal Cosmetics"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Herbal Cosmetics Exports — Natural and Ayurvedic Beauty Care Products for Global Markets"
      filterLabel={`Filter by Cosmetic Product (${cosmeticsList.length} Categories):`}
      allFilterLabel={`All Cosmetics (${cosmeticsList.length})`}
      scrollableFilters={true}
      processLabel="Formulation & Preparation Process:"
      tagsLabel="Key Botanical Ingredients:"
      highlightLabel="Skin & Hair Benefits / Purpose:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Herbal Cosmetics"
            items={COSMETICS_FAQS}
          />
          <SectorExportRangeSection
            title="Herbal & Natural Cosmetics Export Products"
            subtitle="Complete Ayurvedic, herbal skincare, haircare, bath & body, essential oils, organic beauty, and botanical raw material lines"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Ayurvedic Skincare, Botanical Serums, Pure Essential Oils & GMP Manufacturing"
          images={MORE_IMAGES}
        />
      }
      items={cosmeticsList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.ingredients,
        highlightText: item.purposeOfIngredients,
      }))}
    />
  );
};
