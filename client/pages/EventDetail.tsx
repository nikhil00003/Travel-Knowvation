import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Star,
  Share2,
  Heart,
  ArrowLeft,
  Ticket,
  Loader2,
  CheckCircle
} from "lucide-react";

// Mock event data - in a real app this would come from an API
const mockEvents = {
  "1": {
    id: "1",
    title: "Tech Innovation Summit 2025",
    date: "March 15, 2025",
    time: "9:00 AM - 6:00 PM",
    location: "San Francisco Convention Center",
    address: "747 Howard Street, San Francisco, CA 94103",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
    price: "$299",
    attendees: 1250,
    maxAttendees: 1500,
    category: "Technology",
    description: "Join us for the biggest tech innovation summit of the year! Connect with industry leaders, discover cutting-edge technologies, and network with fellow innovators. This full-day event features keynote speakers, panel discussions, hands-on workshops, and exciting product launches.",
    highlights: [
      "Keynote by tech industry leaders",
      "Hands-on workshops and demos",
      "Networking opportunities",
      "Product launches and announcements",
      "Free lunch and refreshments"
    ],
    organizer: {
      name: "Tech Events Co.",
      rating: 4.8,
      events: 42
    },
    rating: 4.9,
    reviews: 156
  },
  "2": {
    id: "2",
    title: "Digital Marketing Masterclass",
    date: "April 8, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "Online Event",
    address: "Virtual Event - Link provided after registration",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    price: "Free",
    attendees: 850,
    maxAttendees: 1000,
    category: "Marketing",
    description: "Master the latest digital marketing strategies in this comprehensive online workshop. Learn from industry experts about social media marketing, content creation, SEO optimization, and conversion tactics that actually work.",
    highlights: [
      "Live interactive sessions",
      "Q&A with marketing experts",
      "Downloadable resources and templates",
      "Certificate of completion",
      "Access to recorded sessions"
    ],
    organizer: {
      name: "Digital Academy",
      rating: 4.6,
      events: 28
    },
    rating: 4.7,
    reviews: 89
  },
  "3": {
    id: "3",
    title: "Annual Music Festival",
    date: "May 16-18, 2025",
    time: "All Day",
    location: "Golden Gate Park, SF",
    address: "Golden Gate Park, San Francisco, CA",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=400&fit=crop",
    price: "$149",
    attendees: 5000,
    maxAttendees: 8000,
    category: "Music",
    description: "Three days of incredible music featuring top artists from around the world. Enjoy multiple stages, food trucks, art installations, and an unforgettable festival experience in beautiful Golden Gate Park.",
    highlights: [
      "50+ artists across multiple stages",
      "Food trucks and craft vendors",
      "Art installations and exhibits",
      "VIP viewing areas available",
      "Family-friendly activities"
    ],
    organizer: {
      name: "SF Music Events",
      rating: 4.9,
      events: 15
    },
    rating: 4.8,
    reviews: 432
  }
};

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated, bookEvent, getUserBookings } = useAuth();
  const navigate = useNavigate();
  const [isBooking, setIsBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const event = id ? mockEvents[id as keyof typeof mockEvents] : null;

  // Check if user has already booked this event
  const userBookings = getUserBookings();
  const isAlreadyBooked = event ? userBookings.some(booking =>
    booking.eventId === event.id && booking.status !== 'cancelled'
  ) : false;

  const handleBookNow = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
      return;
    }

    if (!event) return;

    setIsBooking(true);
    setBookingMessage(null);

    const result = await bookEvent({
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventLocation: event.location,
      eventImage: event.image,
      price: event.price
    });

    setIsBooking(false);

    if (result.success) {
      setBookingMessage({
        type: 'success',
        text: 'Event booked successfully! Check your bookings to view your ticket.'
      });
    } else {
      setBookingMessage({
        type: 'error',
        text: result.error || 'Failed to book event. Please try again.'
      });
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Event Not Found</h1>
            <p className="text-gray-600 mb-8">
              Sorry, we couldn't find the event you're looking for.
            </p>
            <Link to="/events">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Events
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-6 left-6">
          <Badge className="mb-2">{event.category}</Badge>
          <h1 className="text-4xl font-bold text-white mb-2">{event.title}</h1>
          <div className="flex items-center text-white/90">
            <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
            <span className="mr-4">{event.rating} ({event.reviews} reviews)</span>
            <Users className="h-4 w-4 mr-1" />
            <span>{event.attendees} attending</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Back Button */}
            <Link to="/events" className="inline-flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Events
            </Link>

            {/* Event Details */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">About This Event</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {event.description}
                </p>
                
                <h3 className="text-xl font-semibold mb-4">Event Highlights</h3>
                <ul className="space-y-2">
                  {event.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-600">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Organizer Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Event Organizer</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{event.organizer.name}</h4>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">
                        {event.organizer.rating} • {event.organizer.events} events organized
                      </span>
                    </div>
                  </div>
                  <Button variant="outline">View Profile</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {event.price}
                  </div>
                  <p className="text-gray-600">per person</p>
                </div>

                {/* Event Info */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-3 text-gray-400" />
                    <div>
                      <div className="font-medium">{event.date}</div>
                      <div className="text-sm text-gray-600">{event.time}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 mr-3 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium">{event.location}</div>
                      <div className="text-sm text-gray-600">{event.address}</div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-3 text-gray-400" />
                    <div>
                      <div className="font-medium">{event.attendees} / {event.maxAttendees}</div>
                      <div className="text-sm text-gray-600">attendees</div>
                    </div>
                  </div>
                </div>

                {/* Booking Message */}
                {bookingMessage && (
                  <Alert variant={bookingMessage.type === 'error' ? 'destructive' : 'default'} className="mb-4">
                    <AlertDescription>{bookingMessage.text}</AlertDescription>
                  </Alert>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  {isAlreadyBooked ? (
                    <div className="space-y-2">
                      <Button className="w-full" size="lg" variant="outline" disabled>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Already Booked
                      </Button>
                      <Link to="/bookings" className="block">
                        <Button variant="secondary" size="sm" className="w-full">
                          View My Bookings
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleBookNow}
                      disabled={isBooking}
                    >
                      {isBooking ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <Ticket className="mr-2 h-4 w-4" />
                          {isAuthenticated ? 'Book Now' : 'Sign In to Book'}
                        </>
                      )}
                    </Button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">
                      <Heart className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>

                {/* Availability */}
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700 text-center">
                    ✓ {event.maxAttendees - event.attendees} spots available
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
