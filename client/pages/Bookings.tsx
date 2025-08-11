import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Download, 
  Eye,
  X,
  Ticket,
  Star,
  AlertCircle
} from "lucide-react";

export default function Bookings() {
  const { user, isAuthenticated, getUserBookings, cancelBooking } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [cancellingBooking, setCancellingBooking] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/bookings' } } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return null; // Will redirect to login
  }

  const bookings = getUserBookings();

  // Helper function to parse event dates
  const parseEventDate = (dateString: string): Date => {
    // Handle date ranges like "April 5-7, 2025"
    if (dateString.includes('-')) {
      const parts = dateString.split('-');
      const startDate = parts[0].trim(); // "April 5"
      const endPart = parts[1].trim(); // "7, 2025"
      const year = endPart.split(',')[1]?.trim() || new Date().getFullYear().toString();
      const month = startDate.split(' ')[0]; // "April"
      const day = startDate.split(' ')[1]; // "5"
      return new Date(`${month} ${day}, ${year}`);
    }

    // Handle regular dates like "March 15, 2025"
    return new Date(dateString);
  };

  // Filter bookings by status and date
  const now = new Date();
  const upcomingBookings = bookings.filter(booking => {
    const eventDate = parseEventDate(booking.eventDate);
    return booking.status === 'confirmed' && eventDate >= now;
  });

  const pastBookings = bookings.filter(booking => {
    const eventDate = parseEventDate(booking.eventDate);
    return booking.status === 'confirmed' && eventDate < now;
  });
  
  const cancelledBookings = bookings.filter(booking => booking.status === 'cancelled');

  const handleCancelBooking = async (bookingId: string, eventTitle: string) => {
    if (!window.confirm(`Are you sure you want to cancel your booking for "${eventTitle}"?`)) {
      return;
    }

    setCancellingBooking(bookingId);
    setMessage(null);

    const result = await cancelBooking(bookingId);
    
    setCancellingBooking(null);

    if (result.success) {
      setMessage({ type: 'success', text: 'Booking cancelled successfully.' });
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to cancel booking.' });
    }
  };

  const BookingCard = ({ booking, showCancel = false }: { booking: any; showCancel?: boolean }) => {
    const eventDate = parseEventDate(booking.eventDate);
    const bookingDate = new Date(booking.bookingDate);
    const isUpcoming = eventDate >= new Date();

    return (
      <Card className="overflow-hidden">
        <div className="flex">
          {/* Event Image */}
          <div className="w-32 h-32 flex-shrink-0">
            <img 
              src={booking.eventImage} 
              alt={booking.eventTitle}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Booking Details */}
          <div className="flex-1 p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1">
                  {booking.eventTitle}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {booking.eventDate}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {booking.eventTime}
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  {booking.eventLocation}
                </div>
              </div>
              
              <div className="text-right">
                <Badge 
                  variant={booking.status === 'confirmed' ? 'default' : 
                          booking.status === 'cancelled' ? 'destructive' : 'secondary'}
                >
                  {booking.status}
                </Badge>
                <div className="text-lg font-semibold text-gray-900 mt-1">
                  {booking.price}
                </div>
              </div>
            </div>
            
            {/* Booking Info */}
            <div className="bg-gray-50 rounded-lg p-3 mb-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Ticket ID:</span>
                  <div className="font-medium">{booking.ticketId}</div>
                </div>
                <div>
                  <span className="text-gray-500">Booked on:</span>
                  <div className="font-medium">{bookingDate.toLocaleDateString()}</div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Link to={`/events/${booking.eventId}`}>
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  View Event
                </Button>
              </Link>
              
              {booking.status === 'confirmed' && (
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download Ticket
                </Button>
              )}
              
              {showCancel && booking.status === 'confirmed' && isUpcoming && (
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => handleCancelBooking(booking.id, booking.eventTitle)}
                  disabled={cancellingBooking === booking.id}
                >
                  {cancellingBooking === booking.id ? (
                    <>Cancelling...</>
                  ) : (
                    <>
                      <X className="mr-2 h-4 w-4" />
                      Cancel
                    </>
                  )}
                </Button>
              )}
              
              {booking.status === 'confirmed' && !isUpcoming && (
                <Button variant="outline" size="sm">
                  <Star className="mr-2 h-4 w-4" />
                  Rate Event
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  const EmptyState = ({ title, description }: { title: string; description: string }) => (
    <div className="text-center py-12">
      <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
        <Ticket className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      <Link to="/events">
        <Button>Browse Events</Button>
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
            <p className="text-gray-600">
              Manage your event tickets and view booking history
            </p>
          </div>

          {/* Messages */}
          {message && (
            <Alert variant={message.type === 'error' ? 'destructive' : 'default'} className="mb-6">
              <AlertDescription>{message.text}</AlertDescription>
            </Alert>
          )}

          {/* Booking Stats */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{upcomingBookings.length}</div>
                <div className="text-sm text-gray-600">Upcoming Events</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-gray-900">{pastBookings.length}</div>
                <div className="text-sm text-gray-600">Past Events</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{cancelledBookings.length}</div>
                <div className="text-sm text-gray-600">Cancelled</div>
              </CardContent>
            </Card>
          </div>

          {/* Bookings Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingBookings.length})
              </TabsTrigger>
              <TabsTrigger value="past">
                Past ({pastBookings.length})
              </TabsTrigger>
              <TabsTrigger value="cancelled">
                Cancelled ({cancelledBookings.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              {upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} showCancel={true} />
                  ))}
                </div>
              ) : (
                <EmptyState 
                  title="No upcoming events"
                  description="You don't have any upcoming event bookings. Discover amazing events to attend!"
                />
              )}
            </TabsContent>

            <TabsContent value="past" className="mt-6">
              {pastBookings.length > 0 ? (
                <div className="space-y-4">
                  {pastBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              ) : (
                <EmptyState 
                  title="No past events"
                  description="You haven't attended any events yet. Start booking to build your event history!"
                />
              )}
            </TabsContent>

            <TabsContent value="cancelled" className="mt-6">
              {cancelledBookings.length > 0 ? (
                <div className="space-y-4">
                  {cancelledBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No cancelled bookings</h3>
                  <p className="text-gray-600">You haven't cancelled any bookings.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
