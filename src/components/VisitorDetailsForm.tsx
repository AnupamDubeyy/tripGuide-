import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Users, Mail, Phone, User } from "lucide-react";

export interface VisitorDetails {
  name: string;
  email: string;
  phone: string;
  numberOfVisitors: number;
}

interface VisitorDetailsFormProps {
  onSubmit: (data: VisitorDetails) => void;
  onBack: () => void;
}

export const VisitorDetailsForm = ({ onSubmit, onBack }: VisitorDetailsFormProps) => {
  const [details, setDetails] = useState<VisitorDetails>({
    name: "",
    email: "",
    phone: "",
    numberOfVisitors: 1,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (details.name && details.email && details.phone && details.numberOfVisitors > 0) {
      onSubmit(details);
    }
  };

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Visitor Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={details.name}
            onChange={(e) => setDetails({ ...details, name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={details.email}
            onChange={(e) => setDetails({ ...details, email: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={details.phone}
            onChange={(e) => setDetails({ ...details, phone: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="visitors" className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            Number of Visitors
          </Label>
          <Input
            id="visitors"
            type="number"
            min="1"
            max="20"
            value={details.numberOfVisitors}
            onChange={(e) => setDetails({ ...details, numberOfVisitors: parseInt(e.target.value) || 1 })}
            required
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="button" variant="outline" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button type="submit" className="flex-1">
            Continue to Payment
          </Button>
        </div>
      </form>
    </Card>
  );
};
