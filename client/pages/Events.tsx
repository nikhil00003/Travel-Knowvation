import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import EventCard from "@/components/EventCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Search, Filter, Calendar, MapPin, SlidersHorizontal } from "lucide-react";

// Mock data for events
const allEvents = [
  {
    id: "1",
    title: "Tech Innovation Summit 2025",
    date: "March 15, 2025",
    time: "9:00 AM - 6:00 PM",
    location: "San Francisco Convention Center",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop",
    price: "$299",
    attendees: 1250,
    category: "Technology"
  },
  {
    id: "2",
    title: "Digital Marketing Masterclass",
    date: "April 8, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "Online Event",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop",
    price: "Free",
    attendees: 850,
    category: "Marketing"
  },
  {
    id: "3",
    title: "Annual Music Festival",
    date: "May 16-18, 2025",
    time: "All Day",
    location: "Golden Gate Park, SF",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=200&fit=crop",
    price: "$149",
    attendees: 5000,
    category: "Music"
  },
  {
    id: "4",
    title: "Startup Pitch Competition",
    date: "March 28, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "TechCrunch Disrupt, SF",
    image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=400&h=200&fit=crop",
    price: "$50",
    attendees: 300,
    category: "Business"
  },
  {
    id: "5",
    title: "Art Gallery Opening",
    date: "April 18, 2025",
    time: "7:00 PM - 10:00 PM",
    location: "SFMOMA",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
    price: "$25",
    attendees: 200,
    category: "Arts & Culture"
  },
  {
    id: "6",
    title: "Food & Wine Festival",
    date: "June 12, 2025",
    time: "12:00 PM - 8:00 PM",
    location: "Union Square, SF",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=200&fit=crop",
    price: "$75",
    attendees: 1500,
    category: "Food & Drink"
  }
];

const categories = ["All", "Technology", "Business", "Marketing", "Music", "Arts & Culture", "Food & Drink", "Sports"];
const priceRanges = ["All", "Free", "$1-$50", "$51-$100", "$101-$200", "$200+"];
const dateRanges = ["All", "Today", "This Week", "This Month", "Next Month"];

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedDate, setSelectedDate] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  // Initialize state from URL parameters
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    const urlCategory = searchParams.get("category") || "All";

    setSearchQuery(urlSearch);
    setSelectedCategory(categories.includes(urlCategory) ? urlCategory : "All");
  }, [searchParams]);

  // Update URL when filters change
  const updateURL = (search: string, category: string, price: string, date: string) => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (category !== "All") params.set("category", category);
    if (price !== "All") params.set("price", price);
    if (date !== "All") params.set("date", date);

    setSearchParams(params);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateURL(value, selectedCategory, selectedPrice, selectedDate);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category, selectedPrice, selectedDate);
  };

  const handlePriceChange = (price: string) => {
    setSelectedPrice(price);
    updateURL(searchQuery, selectedCategory, price, selectedDate);
  };

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    updateURL(searchQuery, selectedCategory, selectedPrice, date);
  };

  const filteredEvents = allEvents.filter(event => {
    const matchesSearch = !searchQuery ||
                         event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;

    const matchesPrice = selectedPrice === "All" || (() => {
      const price = event.price.toLowerCase();
      switch (selectedPrice) {
        case "Free": return price === "free";
        case "$1-$50": return price !== "free" && parseInt(price.replace(/\D/g, '')) <= 50;
        case "$51-$100": return price !== "free" && parseInt(price.replace(/\D/g, '')) >= 51 && parseInt(price.replace(/\D/g, '')) <= 100;
        case "$101-$200": return price !== "free" && parseInt(price.replace(/\D/g, '')) >= 101 && parseInt(price.replace(/\D/g, '')) <= 200;
        case "$200+": return price !== "free" && parseInt(price.replace(/\D/g, '')) > 200;
        default: return true;
      }
    })();

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Discover Events
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find amazing events happening near you and around the world
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search events, venues, or organizers"
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
              
              {/* Location Filter */}
              <div className="relative lg:w-48">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Location"
                  className="pl-10 h-12"
                />
              </div>
              
              {/* Date Filter */}
              <div className="relative lg:w-48">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10 pointer-events-none" />
                <Select value={selectedDate} onValueChange={handleDateChange}>
                  <SelectTrigger className="h-12 pl-10">
                    <SelectValue placeholder="Date" />
                  </SelectTrigger>
                  <SelectContent className="z-50">
                    {dateRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* More Filters Button */}
              <Button 
                variant="outline" 
                className="h-12 px-6"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
            
            {/* Expanded Filters */}
            {showFilters && (
              <Card className="mt-4">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="z-50">
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price Range
                      </label>
                      <Select value={selectedPrice} onValueChange={handlePriceChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="z-50">
                          {priceRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-end">
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => {
                          setSelectedCategory("All");
                          setSelectedPrice("All");
                          setSelectedDate("All");
                          setSearchQuery("");
                          setSearchParams({});
                        }}
                      >
                        Reset Filters
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {filteredEvents.length} Events Found
              </h2>
              <p className="text-gray-600 mt-1">
                {selectedCategory !== "All" && `in ${selectedCategory}`}
                {searchQuery && ` matching "${searchQuery}"`}
              </p>
            </div>
            
            <Select defaultValue="date">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="z-50">
                <SelectItem value="date">Date (Earliest)</SelectItem>
                <SelectItem value="date-desc">Date (Latest)</SelectItem>
                <SelectItem value="price-low">Price (Low to High)</SelectItem>
                <SelectItem value="price-high">Price (High to Low)</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No events found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filters to find what you're looking for.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedPrice("All");
                  setSelectedDate("All");
                  setSearchQuery("");
                  setSearchParams({});
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
