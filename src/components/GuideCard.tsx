import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Languages, Award, MapPin } from "lucide-react";

export interface TourGuide {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  languages: string[];
  specialties: string[];
  experience: string;
  pricePerPerson: number;
  bio: string;
}

interface GuideCardProps {
  guide: TourGuide;
  onSelect: (guide: TourGuide) => void;
}

export const GuideCard = ({ guide, onSelect }: GuideCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="grid md:grid-cols-[200px,1fr] gap-4">
        <div className="aspect-square md:aspect-auto overflow-hidden bg-muted">
          <img
            src={guide.image}
            alt={guide.name}
            className="w-full h-full object-cover"
          />
        </div>
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-2xl font-bold mb-1">{guide.name}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Award className="h-4 w-4 text-primary" />
                <span>{guide.experience}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-bold text-lg">{guide.rating}</span>
                <span className="text-sm text-muted-foreground">({guide.reviewCount})</span>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground mb-4 line-clamp-2">{guide.bio}</p>

          <div className="space-y-3 mb-4">
            <div className="flex items-start gap-2">
              <Languages className="h-4 w-4 text-secondary mt-0.5" />
              <div className="flex flex-wrap gap-1">
                {guide.languages.map((lang) => (
                  <Badge key={lang} variant="secondary" className="text-xs">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-primary mt-0.5" />
              <div className="flex flex-wrap gap-1">
                {guide.specialties.map((specialty) => (
                  <Badge key={specialty} variant="outline" className="text-xs">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <span className="text-2xl font-bold text-primary">
                ₹{guide.pricePerPerson.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground text-sm ml-1">per person</span>
            </div>
            <Button onClick={() => onSelect(guide)} size="lg">
              Select Guide
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};
