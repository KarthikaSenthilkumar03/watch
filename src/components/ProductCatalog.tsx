import { ProductCard } from "./ProductCard";
import watchLuxurySilver from "@/assets/watch-luxury-silver.jpg";
import watchSmartwatch from "@/assets/watch-smartwatch.jpg";
import watchGoldDress from "@/assets/watch-gold-dress.jpg";
import watchDivingBlue from "@/assets/watch-diving-blue.jpg";
import watchVintage from "@/assets/watch-vintage.jpg";
import watchWomensRosegold from "@/assets/watch-womens-rosegold.jpg";

const products = [
  {
    id: 1,
    title: "Swiss Luxury Chronograph",
    brand: "TimeSwiss",
    description: "The Swiss Luxury Chronograph is a premium timepiece known for its precision engineering and elegant design. Features Swiss movement with chronograph functionality.",
    price: 1299.99,
    originalPrice: 1599.99,
    discount: 18.8,
    image: watchLuxurySilver,
  },
  {
    id: 2,
    title: "Smart Fitness Watch",
    brand: "TechTime",
    description: "Advanced smartwatch with fitness tracking, heart rate monitoring, GPS, and 7-day battery life. Perfect for active lifestyles and health monitoring.",
    price: 249.99,
    originalPrice: 299.99,
    discount: 16.7,
    image: watchSmartwatch,
  },
  {
    id: 3,
    title: "Classic Gold Dress Watch",
    brand: "Elegance",
    description: "Timeless gold dress watch with genuine leather strap. Ultra-thin profile makes it perfect for formal occasions and business meetings.",
    price: 599.99,
    originalPrice: 749.99,
    discount: 20.0,
    image: watchGoldDress,
  },
  {
    id: 4,
    title: "Professional Diving Watch",
    brand: "OceanMaster",
    description: "Professional diving watch with 300m water resistance, unidirectional bezel, and luminous markers. Built for underwater adventures.",
    price: 899.99,
    originalPrice: 1099.99,
    discount: 18.2,
    image: watchDivingBlue,
  },
  {
    id: 5,
    title: "Vintage Heritage Collection",
    brand: "Heritage Time",
    description: "Vintage-inspired timepiece with classic Roman numerals and hand-stitched leather strap. Combines traditional craftsmanship with modern reliability.",
    price: 449.99,
    originalPrice: 549.99,
    discount: 18.2,
    image: watchVintage,
  },
  {
    id: 6,
    title: "Women's Rose Gold Elegance",
    brand: "LuxeFemme",
    description: "Delicate rose gold watch with mesh bracelet designed for the modern woman. Minimalist dial with premium Swiss quartz movement.",
    price: 379.99,
    originalPrice: 469.99,
    discount: 19.1,
    image: watchWomensRosegold,
  },
];

export const ProductCatalog = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Product Catalog
          </h1>
          <p className="text-xl text-muted-foreground">
            Discover amazing products
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};