import { useState } from "react";
import { BookingForm, type BookingData } from "@/components/BookingForm";
import { GuideSelection } from "@/components/GuideSelection";
import { VisitorDetailsForm, type VisitorDetails } from "@/components/VisitorDetailsForm";
import { PaymentSection } from "@/components/PaymentSection";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Shield, Star } from "lucide-react";
import type { TourGuide } from "@/components/GuideCard";
import heroImage from "@/assets/hero-india.jpg";

type BookingStep = "search" | "select-guide" | "details" | "payment" | "complete";

const Index = () => {
  const [step, setStep] = useState<BookingStep>("search");
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<TourGuide | null>(null);
  const [visitorDetails, setVisitorDetails] = useState<VisitorDetails | null>(null);

  const handleBookingSubmit = (data: BookingData) => {
    setBookingData(data);
    setStep("select-guide");
  };

  const handleGuideSelect = (guide: TourGuide) => {
    setSelectedGuide(guide);
    setStep("details");
  };

  const handleVisitorDetailsSubmit = (data: VisitorDetails) => {
    setVisitorDetails(data);
    setStep("payment");
  };

  const handlePaymentComplete = () => {
    setStep("complete");
    setTimeout(() => {
      setStep("search");
      setBookingData(null);
      setSelectedGuide(null);
      setVisitorDetails(null);
    }, 5000);
  };

  if (step === "complete") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="text-center space-y-4 p-8">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="h-10 w-10 text-white fill-white" />
          </div>
          <h1 className="text-4xl font-bold">Booking Confirmed!</h1>
          <p className="text-xl text-muted-foreground">
            Your tour guide is booked. Check your email for confirmation details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Trip Guide
          </h1>
          <nav className="hidden md:flex gap-6">
            <a href="#destinations" className="text-foreground hover:text-primary transition-colors">
              Destinations
            </a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              About
            </a>
          </nav>
        </div>
      </header>

      {step === "search" && (
        <>
          {/* Hero Section */}
          <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <img src={heroImage} alt="India Tourism" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
            </div>
            <div className="relative z-10 container mx-auto px-4 text-center text-white">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                Discover India with Expert Guides
              </h2>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                Book professional local tour guides for an authentic Indian experience
              </p>
              <div className="max-w-2xl mx-auto">
                <BookingForm onSubmit={handleBookingSubmit} />
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section id="how-it-works" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">1. Choose Your Destination</h3>
                  <p className="text-muted-foreground">
                    Select from our curated list of iconic Indian destinations
                  </p>
                </div>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">2. Book Your Guide</h3>
                  <p className="text-muted-foreground">
                    Pick your preferred date and time, then complete your booking
                  </p>
                </div>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">3. Experience India</h3>
                  <p className="text-muted-foreground">
                    Enjoy a personalized tour with a verified local expert
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Popular Destinations */}
          <section id="destinations" className="py-20">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold text-center mb-12">Popular Destinations</h2>
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                <DestinationCard
                  name="Taj Mahal, Agra"
                  image="/placeholder.svg"
                  rating={4.9}
                  tours={156}
                />
                <DestinationCard
                  name="Jaipur City Palace"
                  image="/placeholder.svg"
                  rating={4.8}
                  tours={142}
                />
                <DestinationCard
                  name="Kerala Backwaters"
                  image="/placeholder.svg"
                  rating={4.9}
                  tours={98}
                />
                <DestinationCard
                  name="Goa Beaches"
                  image="/placeholder.svg"
                  rating={4.7}
                  tours={203}
                />
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-4xl font-bold mb-4">Ready to Explore India?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Join thousands of travelers who have discovered the real India with our expert guides
              </p>
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Start Your Journey
              </Button>
            </div>
          </section>
        </>
      )}

      {step === "select-guide" && bookingData && (
        <GuideSelection
          bookingData={bookingData}
          onSelect={handleGuideSelect}
          onBack={() => setStep("search")}
        />
      )}

      {step === "details" && bookingData && selectedGuide && (
        <div className="container mx-auto px-4 py-12">
          <VisitorDetailsForm
            onSubmit={handleVisitorDetailsSubmit}
            onBack={() => setStep("select-guide")}
          />
        </div>
      )}

      {step === "payment" && bookingData && visitorDetails && selectedGuide && (
        <div className="container mx-auto px-4 py-12">
          <PaymentSection
            bookingData={bookingData}
            visitorDetails={visitorDetails}
            selectedGuide={selectedGuide}
            onBack={() => setStep("details")}
            onComplete={handlePaymentComplete}
          />
        </div>
      )}

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 Trip Guide. Explore India with confidence.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
