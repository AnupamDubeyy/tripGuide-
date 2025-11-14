import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CreditCard, Lock, Check, Star, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { BookingData } from "./BookingForm";
import type { VisitorDetails } from "./VisitorDetailsForm";
import type { TourGuide } from "./GuideCard";

interface PaymentSectionProps {
  bookingData: BookingData;
  visitorDetails: VisitorDetails;
  selectedGuide: TourGuide;
  onBack: () => void;
  onComplete: () => void;
}


export const PaymentSection = ({ bookingData, visitorDetails, selectedGuide, onBack, onComplete }: PaymentSectionProps) => {
  const { toast } = useToast();
  const [processing, setProcessing] = useState(false);
  const totalAmount = selectedGuide.pricePerPerson * visitorDetails.numberOfVisitors;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      toast({
        title: "Booking Confirmed!",
        description: "Your tour guide has been booked successfully. Check your email for details.",
      });
      onComplete();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Lock className="h-5 w-5 text-primary" />
          Secure Payment
        </h2>
        <form onSubmit={handlePayment} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input id="expiry" type="text" placeholder="MM/YY" maxLength={5} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input id="cvv" type="text" placeholder="123" maxLength={3} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardName">Cardholder Name</Label>
            <Input id="cardName" type="text" placeholder="Name on card" required />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onBack} disabled={processing} className="flex-1">
              Back
            </Button>
            <Button type="submit" disabled={processing} className="flex-1">
              {processing ? "Processing..." : `Pay ₹${totalAmount.toLocaleString("en-IN")}`}
            </Button>
          </div>
        </form>
      </Card>

      <Card className="p-6 bg-muted/50">
        <h3 className="text-xl font-semibold mb-4">Booking Summary</h3>
        
        <div className="mb-4 pb-4 border-b">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
              <img src={selectedGuide.image} alt={selectedGuide.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-semibold flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                {selectedGuide.name}
              </h4>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-3 w-3 fill-accent text-accent" />
                <span className="font-medium">{selectedGuide.rating}</span>
                <span className="text-muted-foreground">({selectedGuide.reviewCount} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Destination:</span>
            <span className="font-medium">{bookingData.place}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date:</span>
            <span className="font-medium">{new Date(bookingData.date).toLocaleDateString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time:</span>
            <span className="font-medium">{bookingData.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Visitors:</span>
            <span className="font-medium">{visitorDetails.numberOfVisitors}</span>
          </div>
          <div className="flex justify-between pt-3 border-t">
            <span className="text-muted-foreground">Guide rate:</span>
            <span className="font-medium">₹{selectedGuide.pricePerPerson.toLocaleString("en-IN")} × {visitorDetails.numberOfVisitors}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Total Amount:</span>
            <span className="text-primary">₹{totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-secondary" />
            <span>Professional local guide</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-secondary" />
            <span>Flexible cancellation</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-secondary" />
            <span>24/7 customer support</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
