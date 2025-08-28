import { useState } from "react";
import { MapPin, Star, Users, Wifi, Car, Shield, Filter, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";

const RoomListings = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('latest');
  const [priceRange, setPriceRange] = useState('all');
  const [location, setLocation] = useState('');
  const [roomType, setRoomType] = useState('all');

  // Sample room data
  const rooms = [
    {
      id: 1,
      title: "Spacious PG Room in Koramangala",
      type: "PG Room",
      price: 12000,
      location: "Koramangala, Bangalore",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 24,
      amenities: ["WiFi", "AC", "Meals", "Laundry"],
      available: true,
      description: "Well-furnished PG room with all modern amenities",
      roommates: 2,
      gender: "Male",
    },
    {
      id: 2,
      title: "Modern Shared Flat Near IT Park",
      type: "Shared Flat",
      price: 15000,
      location: "Whitefield, Bangalore",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      rating: 4.6,
      reviews: 18,
      amenities: ["WiFi", "Parking", "Gym", "Security"],
      available: true,
      description: "2BHK flat with modern interiors and great connectivity",
      roommates: 1,
      gender: "Any",
    },
    {
      id: 3,
      title: "Private Room for Students",
      type: "Private Room",
      price: 8000,
      location: "HSR Layout, Bangalore",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      rating: 4.5,
      reviews: 32,
      amenities: ["WiFi", "Study Table", "Wardrobe"],
      available: true,
      description: "Quiet room perfect for students, near colleges",
      roommates: 0,
      gender: "Female",
    },
    {
      id: 4,
      title: "Budget Hostel Room",
      type: "Hostel Room",
      price: 6000,
      location: "Indiranagar, Bangalore",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
      rating: 4.2,
      reviews: 45,
      amenities: ["WiFi", "Common Kitchen", "Recreation"],
      available: true,
      description: "Affordable hostel accommodation with great community",
      roommates: 3,
      gender: "Any",
    },
    {
      id: 5,
      title: "Luxury PG with Premium Amenities",
      type: "PG Room",
      price: 18000,
      location: "Electronic City, Bangalore",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 67,
      amenities: ["AC", "WiFi", "Gym", "Swimming Pool", "Meals"],
      available: true,
      description: "Premium PG with hotel-like amenities and services",
      roommates: 1,
      gender: "Male",
    },
    {
      id: 6,
      title: "Cozy Shared Apartment",
      type: "Shared Flat",
      price: 11000,
      location: "Marathahalli, Bangalore",
      image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop",
      rating: 4.4,
      reviews: 29,
      amenities: ["WiFi", "Balcony", "Kitchen", "Parking"],
      available: false,
      description: "Comfortable 3BHK apartment with homely atmosphere",
      roommates: 2,
      gender: "Female",
    },
  ];

  const filteredRooms = rooms.filter(room => {
    if (location && !room.location.toLowerCase().includes(location.toLowerCase())) return false;
    if (roomType && roomType !== "all" && room.type !== roomType) return false;
    if (priceRange && priceRange !== "all") {
      const [min, max] = priceRange.split('-').map(Number);
      if (room.price < min || room.price > max) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input 
                placeholder="Search by location, area, or landmark..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Select value={roomType} onValueChange={setRoomType}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Room Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="PG Room">PG Room</SelectItem>
                  <SelectItem value="Shared Flat">Shared Flat</SelectItem>
                  <SelectItem value="Private Room">Private Room</SelectItem>
                  <SelectItem value="Hostel Room">Hostel Room</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Budgets</SelectItem>
                  <SelectItem value="0-8000">₹0 - ₹8,000</SelectItem>
                  <SelectItem value="8000-15000">₹8,000 - ₹15,000</SelectItem>
                  <SelectItem value="15000-25000">₹15,000 - ₹25,000</SelectItem>
                  <SelectItem value="25000-50000">₹25,000+</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              {filteredRooms.length} rooms found
            </p>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Room Listings */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredRooms.map((room, index) => (
            <Card 
              key={room.id}
              className={`group hover:shadow-card transition-all duration-300 cursor-pointer animate-scale-in ${!room.available ? 'opacity-60' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant={room.available ? "default" : "destructive"}>
                      {room.available ? "Available" : "Occupied"}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-background/90">
                      {room.type}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <div className="flex items-center space-x-1 bg-background/90 rounded-full px-2 py-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{room.rating}</span>
                      <span className="text-xs text-muted-foreground">({room.reviews})</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-1">
                    {room.title}
                  </h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">₹{room.price.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">per month</p>
                  </div>
                </div>
                
                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{room.location}</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {room.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {room.amenities.slice(0, 4).map((amenity) => (
                    <Badge key={amenity} variant="outline" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {room.amenities.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{room.amenities.length - 4} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{room.roommates} roommate{room.roommates !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-1" />
                    <span>{room.gender} only</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1" disabled={!room.available}>
                    {room.available ? "Contact Owner" : "Not Available"}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Star className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No rooms found matching your criteria</p>
            <Button variant="outline" onClick={() => {
              setLocation('');
              setRoomType('all');
              setPriceRange('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomListings;