import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/pickles_exports_banner.webp';
import mangoPickleImg from '../assets/images/mango_pickle_jar_1785663299589.webp';
import tomatoPickleImg from '../assets/images/tomato_pickle_jar_1785664055943.webp';
import gonguraPickleImg from '../assets/images/gongura_pickle_jar_1785664071317.webp';
import amlaPickleImg from '../assets/images/amla_pickle_jar_1785664087103.webp';
import lemonPickleImg from '../assets/images/lemon_pickle_jar_1785664100116.webp';
import redChilliPickleImg from '../assets/images/red_chilli_pickle_jar_1785664116974.webp';
import redChilliGonguraPickleImg from '../assets/images/red_chilli_gongura_pickle_jar_1785664132250.webp';

import galleryProcessing from '../assets/images/pickles_gallery_processing.webp';
import galleryJarVarieties from '../assets/images/pickles_gallery_jar_varieties.webp';
import gallerySpiceBowls from '../assets/images/pickles_gallery_spice_bowls.webp';
import galleryTraditionalCollection from '../assets/images/pickles_gallery_traditional_collection.webp';

const PICKLES_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of pickles are available in India?',
    paragraphs: [
      'India offers a wide variety of traditional and regional pickles, including Mango Pickle, Lemon Pickle, Tomato Pickle, Amla Pickle, Ginger Pickle, Garlic Pickle, Chilli Pickle, Mixed Vegetable Pickle and other specialty varieties. These products are prepared using different traditional recipes, spices, oils and preservation methods.',
    ],
  },
  {
    question: '2. Which are the major pickle-producing regions in India?',
    paragraphs: [
      'India has several important pickle-producing regions, including Andhra Pradesh, Telangana, Tamil Nadu, Kerala, Karnataka, Maharashtra, Gujarat, Rajasthan and Uttar Pradesh. These regions are known for their unique regional pickle recipes, traditional preparation methods and distinctive flavours.',
    ],
  },
  {
    question: '3. What are the major applications of pickles and traditional condiments?',
    paragraphs: [
      'Pickles and traditional condiments are widely used as food accompaniments, side dishes, flavour enhancers and ingredients in restaurants, hotels, catering services, food processing industries and retail food markets. They are also popular in households and traditional cuisine worldwide.',
    ],
  },
  {
    question: '4. Does India export pickles to international markets?',
    paragraphs: [
      'Yes. India exports a wide range of traditional pickles and processed vegetable products to international markets, including the USA, UAE, Saudi Arabia, Europe, Africa and other Asian countries. Indian exporters supply different varieties through bulk orders, wholesale distribution and customized retail packaging.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing pickles?',
    paragraphs: [
      'International buyers should consider ingredients, taste, flavour, texture, spice levels, oil content, acidity, quality standards, shelf life, packaging and storage requirements. Buyers should also verify food safety certifications, laboratory test reports, ingredient declarations, allergen information and applicable destination-country import regulations.',
    ],
  },
  {
    question: '6. Which pickle varieties have strong demand in international markets?',
    paragraphs: [
      'Mango Pickle, Lemon Pickle, Mixed Vegetable Pickle, Chilli Pickle, Tomato Pickle, Garlic Pickle and Amla Pickle have demand across international markets. Demand varies according to regional food preferences, ethnic food markets and consumer interest in traditional Indian flavours.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global pickle industry?',
    paragraphs: [
      'The global pickle industry offers significant opportunities through traditional Indian pickles, premium regional varieties, organic pickles, customized spice levels, convenient packaging, private-label products and innovative condiment formulations. Growing international interest in ethnic foods and authentic flavours creates opportunities for global sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Mango Pickles',
    items: ['Avakaya Pickle', 'Magaya Pickle', 'Cut Mango Pickle', 'Mango Thokku Pickle', 'Sweet Mango Pickle', 'Spicy Mango Pickle'],
  },
  {
    title: 'Vegetable Pickles',
    items: ['Tomato Pickle', 'Gongura Pickle', 'Lemon Pickle', 'Green Chilli Pickle', 'Red Chilli Pickle', 'Mixed Vegetable Pickle', 'Carrot Pickle', 'Cucumber Pickle', 'Amla Pickle'],
  },
  {
    title: 'Traditional Andhra Pickles',
    items: ['Andhra Avakaya', 'Gongura Pachadi', 'Usirikaya Pachadi', 'Tomato Pachadi', 'Allam Pachadi', 'Dosakaya Pickle', 'Pandu Mirchi Pickle', 'Nimmakaya Pickle'],
  },
  {
    title: 'Fruit Pickles',
    items: ['Lemon Pickle', 'Amla Pickle', 'Tamarind Pickle', 'Gooseberry Pickle', 'Raw Mango Pickle', 'Green Apple Pickle', 'Mixed Fruit Pickle'],
  },
  {
    title: 'Non-Vegetarian Pickles',
    items: ['Chicken Pickle', 'Mutton Pickle', 'Fish Pickle', 'Prawn Pickle', 'Gongura Chicken Pickle', 'Gongura Mutton Pickle', 'Boneless Chicken Pickle'],
  },
  {
    title: 'Seafood Pickles',
    items: ['Prawn Pickle', 'Fish Pickle', 'Shrimp Pickle', 'Crab Pickle', 'Dry Fish Pickle', 'Anchovy Pickle'],
  },
  {
    title: 'Spice & Masala Pickles',
    items: ['Garlic Pickle', 'Ginger Pickle', 'Green Chilli Pickle', 'Red Chilli Pickle', 'Mixed Spice Pickle', 'Tamarind Chutney Pickle'],
  },
  {
    title: 'Oil-Based Pickles',
    items: ['Sesame Oil Pickles', 'Mustard Oil Pickles', 'Groundnut Oil Pickles', 'Sunflower Oil Pickles', 'Traditional Spiced Oil Pickles'],
  },
  {
    title: 'Sweet & Sour Pickles',
    items: ['Sweet Mango Pickle', 'Sweet Lemon Pickle', 'Dates Pickle', 'Tamarind Sweet Pickle', 'Sweet Ginger Pickle'],
  },
  {
    title: 'Chutneys & Pachadi Products',
    items: ['Peanut Chutney', 'Coconut Chutney', 'Tomato Chutney', 'Gongura Chutney', 'Garlic Chutney', 'Curry Leaf Chutney', 'Podi & Chutney Powders'],
  },
  {
    title: 'Pickle Ingredients & Raw Materials',
    items: ['Mustard Seeds', 'Fenugreek Seeds', 'Red Chilli Powder', 'Turmeric Powder', 'Pickling Spices', 'Edible Oils', 'Tamarind'],
  },
  {
    title: 'Pickle Packaging & Wholesale Products',
    items: ['Glass Jar Pickles', 'Plastic Container Pickles', 'Vacuum-Packed Pickles', 'Ready-to-Eat Pickles', 'Premium Pickle Gift Packs', 'Bulk Wholesale Pickles', 'Private Label Pickles'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryProcessing, caption: 'Hygienic Pickle Processing, Spice Prep & Export Glass Jars' },
  { src: galleryJarVarieties, caption: 'Mango, Lime, Chilli, Garlic & Mixed Vegetable Jars' },
  { src: gallerySpiceBowls, caption: 'Authentic Indian Pickles with Traditional Spices & Oils' },
  { src: galleryTraditionalCollection, caption: 'Artisan Mango, Lime, Chilli & Ginger Export Collection' },
];

interface PickleItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
  keyHighlights: string[];
}

export const PicklesPage: React.FC = () => {
  const picklesList: PickleItem[] = [
    {
      id: 'mango-pickle',
      name: 'Mango Pickle',
      image: mangoPickleImg,
      manufacturingProcess: `Fresh raw mangoes are sourced from trusted farmers and carefully selected for quality. The mangoes are thoroughly washed with clean water, completely dried to remove moisture, and cut into uniform pieces. A blend of red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, and optional garlic is mixed with the mango pieces. The mixture is allowed to mature naturally for a few days to develop its authentic taste and aroma. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and made ready for distribution.`,
      ingredients: ['Raw Mango', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic (Optional)'],
      purposeOfIngredients: `Raw mango provides a crisp bite and distinct tartness. Red chilli powder delivers authentic spicy heat and vibrant red color. Mustard powder adds a sharp pungent kick and body to the spice mix. Fenugreek powder provides a warm, nutty aroma and digestion benefits. Turmeric powder acts as a natural antioxidant and colorant. Sesame oil binds the spices, acts as a natural preservative, and seals in freshness. Salt enhances overall flavor and cures the raw fruit. Garlic (optional) adds savory complexity.`,
      keyHighlights: ['Made with selected raw mangoes', '100% pure sesame oil base', 'Natural preservation process', 'Hygienically packed for export']
    },
    {
      id: 'tomato-pickle',
      name: 'Tomato Pickle',
      image: tomatoPickleImg,
      manufacturingProcess: `Fresh, ripe tomatoes are sourced from trusted farmers and carefully selected for quality. The tomatoes are thoroughly washed with clean water, dried to remove excess moisture, and cut into pieces. They are then cooked until the moisture reduces and mixed with red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, garlic, and tamarind (optional). The mixture is cooked until it reaches the desired consistency and allowed to cool naturally. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Tomatoes', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic', 'Tamarind (Optional)'],
      purposeOfIngredients: `Fresh ripe tomatoes provide a rich, tangy base and sweet-savory body. Red chilli powder brings a fiery spice profile and deep red hue. Mustard powder adds pungency and thickens the gravy. Fenugreek powder introduces a subtle bitter-aromatic note. Turmeric powder offers antimicrobial properties and natural color. Sesame oil preserves the slow-cooked reduction and imparts a smooth mouthfeel. Garlic and tamarind enhance the savory depth and mouth-watering tartness.`,
      keyHighlights: ['Rich farm fresh tomatoes', 'Slow-cooked natural reduction', 'Authentic traditional recipe', 'Zero added artificial colors']
    },
    {
      id: 'gongura-pickle',
      name: 'Gongura Pickle',
      image: gonguraPickleImg,
      manufacturingProcess: `Fresh gongura (sorrel) leaves are sourced from trusted farmers and carefully selected for quality. The leaves are thoroughly washed with clean water, dried to remove excess moisture, and lightly cooked or sautéed until soft. A blend of red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, garlic, and cumin seeds is prepared and mixed with the cooked gongura. The mixture is allowed to cool naturally and mature for a short period to develop its authentic flavor. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Gongura Leaves', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic', 'Cumin Seeds'],
      purposeOfIngredients: `Fresh gongura (sorrel) leaves provide a signature natural sourness and rich iron content. Red chilli powder balances the tart sorrel with bold spiciness. Mustard and cumin seeds add warm roasted notes and digestive aroma. Fenugreek powder gives a gentle aromatic undertone. Turmeric powder acts as a natural stabilizer and health booster. Sesame oil coats the leaves, preserving freshness and bringing out authentic South Indian flavor. Garlic adds a robust savory punch.`,
      keyHighlights: ['Handpicked sorrel leaves', 'Traditional South Indian recipe', 'Rich natural tangy flavor', 'Export quality airtight packaging']
    },
    {
      id: 'amla-pickle',
      name: 'Amla Pickle',
      image: amlaPickleImg,
      manufacturingProcess: `Fresh amla (Indian gooseberries) are sourced from trusted farmers and carefully selected for quality. The amla fruits are thoroughly washed with clean water, steamed or boiled until slightly soft, and allowed to cool. The seeds are removed, and the amla pieces are mixed with red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, and garlic (optional). The mixture is allowed to mature naturally to develop its rich flavor. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Amla (Indian Gooseberry)', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic (Optional)'],
      purposeOfIngredients: `Fresh amla (Indian gooseberry) provides a unique astringent-sour bite and dense Vitamin C immunity benefits. Red chilli powder adds robust spice to contrast the sour gooseberries. Mustard powder and fenugreek powder impart a traditional aromatic kick and thick gravy texture. Turmeric powder and salt act as natural curing agents and flavor enhancers. Sesame oil penetrates the steamed amla pieces, ensuring long shelf life and rich taste. Garlic (optional) offers depth.`,
      keyHighlights: ['Fresh organic Indian gooseberries', 'Naturally rich in Vitamin C', 'Tangy and spicy flavor blend', 'Strict hygienic processing']
    },
    {
      id: 'lemon-pickle',
      name: 'Lemon Pickle',
      image: lemonPickleImg,
      manufacturingProcess: `Fresh lemons are sourced from trusted farmers and carefully selected for quality. The lemons are thoroughly washed with clean water, dried completely to remove moisture, and cut into uniform pieces. The lemon pieces are mixed with red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, and garlic (optional). The mixture is allowed to mature naturally for several days to develop its rich flavor and aroma. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Lemons', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic (Optional)'],
      purposeOfIngredients: `Fresh lemons provide a zesty citrus crunch and intense tangy flavor. Red chilli powder counters the natural acidity with fiery heat. Mustard powder and fenugreek powder enhance the spice blend and aid in softening the citrus rind during curing. Turmeric powder and salt draw out excess moisture to cure the rind naturally. Sesame oil preserves the sun-matured lemon pieces and softens spiciness into a well-rounded gourmet taste.`,
      keyHighlights: ['Juicy thin-skinned lemons', 'Traditional sun-matured curing', 'Zesty tangy & spicy taste', 'Long shelf life export pack']
    },
    {
      id: 'red-chilli-pickle',
      name: 'Red Chilli Pickle',
      image: redChilliPickleImg,
      manufacturingProcess: `Fresh red chillies are sourced from trusted farmers and carefully selected for quality. The chillies are thoroughly washed with clean water, completely dried to remove moisture, and slit or cut into pieces. The chillies are mixed with red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, garlic, and lemon juice (optional). The mixture is allowed to mature naturally for several days to develop its rich flavor and aroma. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Red Chillies', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic', 'Lemon Juice (Optional)'],
      purposeOfIngredients: `Fresh red chillies supply a bold, vibrant pepper crunch and intense authentic heat. Red chilli powder intensifies the fiery flavor profile. Mustard powder provides a pungent bite and thick spice coating. Fenugreek powder adds aromatic balance to the intense spice. Turmeric powder contributes natural color and preservation. Sesame oil cools and mellows the chilli oil matrix while naturally curing the peppers. Lemon juice (optional) adds a delightful splash of acidity.`,
      keyHighlights: ['Fresh ripe farm red chillies', 'Fiery authentic spice flavor', 'Natural oil curing', 'Standardized export packing']
    },
    {
      id: 'red-chilli-gongura-pickle',
      name: 'Red Chilli Gongura Pickle',
      image: redChilliGonguraPickleImg,
      manufacturingProcess: `Fresh red chillies and gongura (sorrel) leaves are sourced from trusted farmers and carefully selected for quality. The ingredients are thoroughly washed with clean water and completely dried to remove moisture. The gongura leaves are lightly cooked until soft, while the red chillies are cut into pieces. They are then mixed with red chilli powder, mustard powder, salt, fenugreek powder, turmeric powder, sesame oil, garlic, and cumin seeds. The mixture is allowed to mature naturally for a few days to develop its rich flavor and aroma. After quality inspection, the pickle is hygienically packed in food-grade jars, sealed, labeled, and prepared for distribution.`,
      ingredients: ['Fresh Red Chillies', 'Fresh Gongura Leaves', 'Red Chilli Powder', 'Mustard Powder', 'Salt', 'Fenugreek Powder', 'Turmeric Powder', 'Sesame Oil', 'Garlic', 'Cumin Seeds'],
      purposeOfIngredients: `Fresh red chillies and gongura leaves combine fiery heat with sour sorrel tartness for a unique dual flavor profile. Mustard powder and cumin seeds add warm roasted spice notes. Fenugreek powder and turmeric powder balance the acidity and provide natural health benefits. Sesame oil unites the leafy sorrel and sliced chillies, creating a rich oil cure that preserves the vibrant flavors. Garlic adds a savory bite that ties the sour-spicy blend together.`,
      keyHighlights: ['Unique fusion of sorrel and red chillies', 'Tangy and spicy combination', 'Pure sesame oil formulation', 'Export certified for global markets']
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Traditional Pickles"
      breadcrumbText="Pickles"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Pickles Exports — Authentic Indian Pickles for Global Markets"
      filterLabel={`Filter by Pickle Variety (${picklesList.length} Items):`}
      allFilterLabel={`All Pickles (${picklesList.length})`}
      processLabel="Manufacturing Process:"
      tagsLabel="Ingredients:"
      highlightLabel="Purpose of Ingredients:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Pickles & Traditional Indian Condiments"
            items={PICKLES_FAQS}
          />
          <SectorExportRangeSection
            title="Pickles & Indian Preserved Food Export Products"
            subtitle="Authentic Andhra, mango, vegetable, fruit, non-veg, seafood pickles, chutneys, ingredients, and retail/bulk packaging"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Authentic Mango, Lemon, Gongura, Amla, Garlic & Chilli Pickles Prepared for Global Exports"
          images={MORE_IMAGES}
        />
      }
      items={picklesList.map((pickle) => ({
        id: pickle.id,
        name: pickle.name,
        image: pickle.image,
        process: pickle.manufacturingProcess,
        tags: pickle.ingredients,
        highlightText: pickle.purposeOfIngredients,
        keyHighlights: pickle.keyHighlights,
      }))}
    />
  );
};
