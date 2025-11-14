import { GuideCard, type TourGuide } from "@/components/GuideCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import type { BookingData } from "./BookingForm";

interface GuideSelectionProps {
  bookingData: BookingData;
  onSelect: (guide: TourGuide) => void;
  onBack: () => void;
}

// Mock tour guides data - in a real app, this would come from a database
const TOUR_GUIDES: TourGuide[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    image: "/placeholder.svg",
    rating: 4.9,
    reviewCount: 248,
    languages: ["Hindi", "English", "Punjabi"],
    specialties: ["Historical Sites", "Architecture", "Photography"],
    experience: "15+ years experience",
    pricePerPerson: 1500,
    bio: "Passionate about sharing India's rich heritage. Specialized in Mughal architecture and ancient history with engaging storytelling.",
  },
  {
    id: "2",
    name: "Priya Sharma",
    image: "/placeholder.svg",
    rating: 4.8,
    reviewCount: 182,
    languages: ["Hindi", "English", "French"],
    specialties: ["Cultural Tours", "Local Cuisine", "Temples"],
    experience: "10+ years experience",
    pricePerPerson: 1800,
    bio: "Cultural enthusiast and food lover. I'll take you beyond tourist spots to experience authentic local culture and hidden gems.",
  },
  {
    id: "3",
    name: "Arjun Patel",
    image: "/placeholder.svg",
    rating: 4.9,
    reviewCount: 315,
    languages: ["Hindi", "English", "Gujarati", "Spanish"],
    specialties: ["Adventure Tours", "Nature", "Wildlife"],
    experience: "12+ years experience",
    pricePerPerson: 2000,
    bio: "Adventure guide with expertise in eco-tourism. Perfect for those seeking off-the-beaten-path experiences and nature exploration.",
  },
  {
    id: "4",
    name: "Meera Desai",
    image: "/placeholder.svg",
    rating: 4.7,
    reviewCount: 156,
    languages: ["Hindi", "English", "Marathi"],
    specialties: ["Art & Crafts", "Museums", "Shopping"],
    experience: "8+ years experience",
    pricePerPerson: 1600,
    bio: "Art historian and handicraft expert. Ideal for culture lovers interested in traditional arts, crafts, and local artisan communities.",
  },
];

export const GuideSelection = ({ bookingData, onSelect, onBack }: GuideSelectionProps) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>
        <h2 className="text-3xl font-bold mb-2">Available Tour Guides</h2>
        <p className="text-muted-foreground">
          {bookingData.place} • {new Date(bookingData.date).toLocaleDateString("en-IN")} at{" "}
          {bookingData.time}
        </p>
      </div>

      <div className="space-y-6 max-w-4xl">
        {TOUR_GUIDES.map((guide) => (
          <GuideCard key={guide.id} guide={guide} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
};
