import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, MapPin } from "lucide-react";

interface BookingFormProps {
  onSubmit: (data: BookingData) => void;
}

export interface BookingData {
  place: string;
  date: string;
  time: string;
}

const INDIAN_DESTINATIONS = [
  "Taj Mahal, Agra",
  "Jaipur City Palace",
  "Kerala Backwaters",
  "Goa Beaches",
  "Varanasi Ghats",
  "Golden Temple, Amritsar",
  "Mumbai Gateway of India",
  "Delhi Red Fort",
  "Udaipur Lake Palace",
  "Hampi Ruins",
];

export const BookingForm = ({ onSubmit }: BookingFormProps) => {
  const [formData, setFormData] = useState<BookingData>({
    place: "",
    date: "",
    time: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.place && formData.date && formData.time) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card p-6 rounded-xl shadow-lg space-y-4">
      <div className="space-y-2">
        <Label htmlFor="place" className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          Destination
        </Label>
        <Select value={formData.place} onValueChange={(value) => setFormData({ ...formData, place: value })}>
          <SelectTrigger id="place">
            <SelectValue placeholder="Select a destination" />
          </SelectTrigger>
          <SelectContent>
            {INDIAN_DESTINATIONS.map((dest) => (
              <SelectItem key={dest} value={dest}>
                {dest}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date" className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time" className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Time
          </Label>
          <Input
            id="time"
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          />
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg">
        Find Your Guide
      </Button>
    </form>
  );
};
