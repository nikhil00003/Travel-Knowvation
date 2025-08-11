import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventImage: string;
  price: string;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  ticketId: string;
}

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'organizer' | 'admin';
  avatar?: string;
  bookings?: Booking[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  bookEvent: (eventData: EventBookingData) => Promise<{ success: boolean; error?: string; booking?: Booking }>;
  cancelBooking: (bookingId: string) => Promise<{ success: boolean; error?: string }>;
  getUserBookings: () => Booking[];
}

interface EventBookingData {
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventImage: string;
  price: string;
}

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'user' | 'organizer';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('eventease_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('eventease_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication logic
      if (email === 'admin@eventease.com' && password === 'admin123') {
        const userData: User = {
          id: '1',
          email: 'admin@eventease.com',
          firstName: 'Admin',
          lastName: 'User',
          role: 'admin',
          bookings: []
        };
        setUser(userData);
        localStorage.setItem('eventease_user', JSON.stringify(userData));
        setIsLoading(false);
        return { success: true };
      } else if (email === 'organizer@eventease.com' && password === 'organizer123') {
        const userData: User = {
          id: '2',
          email: 'organizer@eventease.com',
          firstName: 'Event',
          lastName: 'Organizer',
          role: 'organizer',
          bookings: []
        };
        setUser(userData);
        localStorage.setItem('eventease_user', JSON.stringify(userData));
        setIsLoading(false);
        return { success: true };
      } else if (email.includes('@') && password.length >= 6) {
        // Default user login
        const userData: User = {
          id: '3',
          email: email,
          firstName: 'John',
          lastName: 'Doe',
          role: 'user',
          bookings: []
        };
        setUser(userData);
        localStorage.setItem('eventease_user', JSON.stringify(userData));
        setIsLoading(false);
        return { success: true };
      } else {
        setIsLoading(false);
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (error) {
      setIsLoading(false);
      return { success: false, error: 'An error occurred during login' };
    }
  };

  const signup = async (data: SignupData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock signup logic
      const userData: User = {
        id: Date.now().toString(),
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        bookings: []
      };
      
      setUser(userData);
      localStorage.setItem('eventease_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      return { success: false, error: 'An error occurred during signup' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eventease_user');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('eventease_user', JSON.stringify(updatedUser));
    }
  };

  const bookEvent = async (eventData: EventBookingData): Promise<{ success: boolean; error?: string; booking?: Booking }> => {
    if (!user) {
      return { success: false, error: 'You must be logged in to book events' };
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const booking: Booking = {
        id: Date.now().toString(),
        eventId: eventData.eventId,
        eventTitle: eventData.eventTitle,
        eventDate: eventData.eventDate,
        eventTime: eventData.eventTime,
        eventLocation: eventData.eventLocation,
        eventImage: eventData.eventImage,
        price: eventData.price,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        ticketId: `TKT-${Date.now()}`
      };

      const currentBookings = user.bookings || [];

      // Check if already booked
      const alreadyBooked = currentBookings.some(b => b.eventId === eventData.eventId);
      if (alreadyBooked) {
        return { success: false, error: 'You have already booked this event' };
      }

      const updatedUser = {
        ...user,
        bookings: [...currentBookings, booking]
      };

      setUser(updatedUser);
      localStorage.setItem('eventease_user', JSON.stringify(updatedUser));

      return { success: true, booking };
    } catch (error) {
      return { success: false, error: 'Failed to book event. Please try again.' };
    }
  };

  const cancelBooking = async (bookingId: string): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: 'You must be logged in' };
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const currentBookings = user.bookings || [];
      const updatedBookings = currentBookings.map(booking =>
        booking.id === bookingId
          ? { ...booking, status: 'cancelled' as const }
          : booking
      );

      const updatedUser = {
        ...user,
        bookings: updatedBookings
      };

      setUser(updatedUser);
      localStorage.setItem('eventease_user', JSON.stringify(updatedUser));

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to cancel booking. Please try again.' };
    }
  };

  const getUserBookings = (): Booking[] => {
    return user?.bookings || [];
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateUser,
    bookEvent,
    cancelBooking,
    getUserBookings
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Demo accounts for testing:
// Admin: admin@eventease.com / admin123
// Organizer: organizer@eventease.com / organizer123
// Regular User: any valid email / password (6+ chars)
