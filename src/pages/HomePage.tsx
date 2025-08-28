import { useState, useEffect } from "react";
import { Search, MapPin, Star, Users, Bed, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import Header from "@/components/Header";
import { roomService } from "@/services/roomService";
import { Room } from "@/lib/supabase";
import { DatabaseTest } from "@/components/DatabaseTest";
import { AuthTest } from "@/components/AuthTest";
import { PostRoomTest } from "@/components/PostRoomTest";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [recentRooms, setRecentRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      title: "PG Rooms",
      description: "Paying guest accommodations with meals",
      icon: Bed,
      count: "2,450+ rooms",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Shared Flats",
      description: "Share apartments with roommates",
      icon: Users,
      count: "1,820+ rooms",
      color: "bg-secondary/10 text-secondary",
    },
    {
      title: "Private Rooms",
      description: "Independent rooms for students & professionals",
      icon: Star,
      count: "3,120+ rooms",
      color: "bg-accent/10 text-accent-foreground",
    },
    {
      title: "Hostel Rooms",
      description: "Budget-friendly hostel accommodations",
      icon: Wifi,
      count: "890+ rooms",
      color: "bg-muted text-muted-foreground",
    },
  ];

  const popularLocations = [
    "Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai", "Kolkata", "Gurgaon"
  ];

  useEffect(() => {
    const fetchRecentRooms = async () => {
      try {
        const rooms = await roomService.getRooms();
        setRecentRooms(rooms.slice(0, 6)); // Show only 6 recent rooms
      } catch (error) {
        console.error('Error fetching recent rooms:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentRooms();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Find Your
              <span className="block bg-gradient-hero bg-clip-text text-transparent">
                Perfect Room
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Discover PGs, shared flats, private rooms, and hostels near you. 
              Connect with verified owners and find your ideal accommodation.
            </p>
            
            {/* Search Bar */}
            <div className="bg-card p-6 rounded-xl shadow-elegant border animate-scale-in">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Location (City, Area)"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Input 
                    placeholder="Budget (₹5000-₹20000)"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
                <div className="md:col-span-1">
                  <Input 
                    placeholder="Room type, amenities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="md:col-span-1">
                  <Button className="w-full bg-gradient-primary hover:opacity-90" asChild>
                    <Link to="/rooms">
                      <Search className="h-4 w-4 mr-2" />
                      Search Rooms
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Database Test - Remove this after setup is complete */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Database Connection Test</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Test your Supabase connection before proceeding
            </p>
          </div>
          <DatabaseTest />
        </div>
      </section>

      {/* Authentication Test - Remove this after setup is complete */}
      <section className="py-16 bg-blue-50">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Authentication Test</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Test your Supabase authentication setup step by step
            </p>
          </div>
          <AuthTest />
        </div>
      </section>

      {/* PostRoom Test - Remove this after setup is complete */}
      <section className="py-16 bg-green-50">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">PostRoom Test</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Test room creation functionality and ensure rooms can be added
            </p>
          </div>
          <PostRoomTest />
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Popular Room Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from various accommodation types that suit your lifestyle and budget
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card 
                key={category.title}
                className="group hover:shadow-card transition-all duration-300 cursor-pointer animate-scale-in border-0 bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${category.color}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {category.description}
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Popular Locations</h2>
            <p className="text-muted-foreground">
              Find rooms in these trending cities and areas
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {popularLocations.map((location, index) => (
              <Button 
                key={location}
                variant="outline"
                className="animate-scale-in hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                style={{ animationDelay: `${index * 50}ms` }}
                asChild
              >
                <Link to={`/rooms?location=${location}`}>
                  {location}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Rooms */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Recently Added Rooms</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check out the latest rooms added to our platform
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : recentRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentRooms.map((room, index) => (
                <Card 
                  key={room.id}
                  className="group hover:shadow-card transition-all duration-300 cursor-pointer animate-scale-in border-0 bg-card/50 backdrop-blur"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        {room.room_type}
                      </Badge>
                      <span className="text-lg font-bold text-primary">
                        ₹{room.monthly_rent.toLocaleString()}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {room.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {room.description}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      {room.area}, {room.city}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {room.amenities.slice(0, 3).map((amenity, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                      {room.amenities.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{room.amenities.length - 3} more
                        </Badge>
                      )}
                    </div>
                    <Button className="w-full" size="sm" asChild>
                      <Link to={`/rooms/${room.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>No rooms available at the moment. Check back later!</p>
            </div>
          )}
          
          {recentRooms.length > 0 && (
            <div className="text-center mt-8">
              <Button variant="outline" asChild>
                <Link to="/rooms">
                  View All Rooms
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container text-center animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Room?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of students and professionals who found their perfect accommodation through LocaleSeek
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/rooms">
                Browse All Rooms
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
              <Link to="/post-room">
                Post Your Room
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;