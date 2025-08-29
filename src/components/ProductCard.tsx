import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface Product {
  id: number;
  title: string;
  brand: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const handleViewDetails = () => {
    console.log(`Viewing details for product ${product.id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-secondary">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-lg text-foreground line-clamp-2">
            {product.title}
          </h3>
          
          <p className="text-brand-text font-medium">
            {product.brand}
          </p>
          
          <p className="text-muted-foreground text-sm line-clamp-3">
            {product.description}
          </p>
          
          <div className="flex items-center gap-2 pt-2">
            <span className="text-2xl font-bold text-price-text">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-discount-text font-medium">
              -{product.discount.toFixed(1)}%
            </span>
          </div>
          
          <Button 
            onClick={handleViewDetails}
            className="w-full mt-4"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};