import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";

interface DestinationCardProps {
  name: string;
  image: string;
  rating: number;
  tours: number;
}

export const DestinationCard = ({ name, image, rating, tours }: DestinationCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          {name}
        </h3>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="font-medium">{rating}</span>
          </div>
          <span className="text-muted-foreground">{tours} tours available</span>
        </div>
      </CardContent>
    </Card>
  );
};
