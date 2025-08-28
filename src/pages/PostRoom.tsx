import { useState, useRef, useEffect } from "react";
import { Upload, MapPin, Camera, DollarSign, Loader2, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/contexts/AuthContext";
import { roomService, CreateRoomData } from "@/services/roomService";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";

const PostRoom = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "PG" as "PG" | "Shared Flat" | "Private Room" | "Hostel",
    monthly_rent: "",
    location: "",
    description: "",
    amenities: [] as string[],
    gender_preference: "Any" as "Male" | "Female" | "Any",
    contact_number: "",
    available_from: new Date().toISOString().split('T')[0], // Set today's date as default
    area: "",
    city: "",
    state: "",
    pincode: "",
    deposit_amount: "",
    price: "", // Keep for backward compatibility
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const amenityOptions = [
    "WiFi", "AC", "Meals", "Laundry", "Parking", "Gym", "Swimming Pool", 
    "Security", "Housekeeping", "Study Table", "Wardrobe", "Balcony"
  ];

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev.amenities, amenity]
        : prev.amenities.filter(a => a !== amenity)
    }));
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).slice(0, 10 - selectedImages.length);
      setSelectedImages(prev => [...prev, ...newImages]);
      
      // Create preview URLs
      newImages.forEach(file => {
        const url = URL.createObjectURL(file);
        setImageUrls(prev => [...prev, url]);
      });
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImageUrls(prev => {
      const newUrls = prev.filter((_, i) => i !== index);
      // Revoke the removed URL to free memory
      URL.revokeObjectURL(prev[index]);
      return newUrls;
    });
  };

  const openFileSelector = () => {
    fileInputRef.current?.click();
  };

  // Cleanup image URLs when component unmounts
  useEffect(() => {
    return () => {
      imageUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [imageUrls]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    console.log('=== POST ROOM FORM SUBMISSION ===');
    console.log('Current user:', user);
    console.log('Form data:', formData);

    if (!user) {
      setError("You must be logged in to post a room");
      setLoading(false);
      return;
    }

    // Validate required fields
    if (!formData.title.trim()) {
      setError("Room title is required");
      setLoading(false);
      return;
    }

    if (!formData.monthly_rent || parseFloat(formData.monthly_rent) <= 0) {
      setError("Monthly rent must be greater than 0");
      setLoading(false);
      return;
    }

    if (!formData.location.trim()) {
      setError("Location is required");
      setLoading(false);
      return;
    }

    if (!formData.description.trim()) {
      setError("Description is required");
      setLoading(false);
      return;
    }

    if (!formData.available_from) {
      setError("Available from date is required");
      setLoading(false);
      return;
    }

    if (!formData.contact_number.trim()) {
      setError("Contact number is required");
      setLoading(false);
      return;
    }

    if (!formData.area.trim() || !formData.city.trim() || !formData.state.trim() || !formData.pincode.trim()) {
      setError("Area, city, state, and pincode are required");
      setLoading(false);
      return;
    }

    try {
      // Convert images to base64 strings for now (in production, upload to Supabase Storage)
      const imagePromises = selectedImages.map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            const base64 = reader.result as string;
            resolve(base64);
          };
          reader.readAsDataURL(file);
        });
      });

      const imageBase64Strings = await Promise.all(imagePromises);

      const roomData: CreateRoomData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.monthly_rent), // Use monthly_rent as price
        location: formData.location.trim(),
        room_type: formData.type,
        amenities: formData.amenities,
        images: imageBase64Strings,
        contact_number: formData.contact_number.trim(),
        available_from: formData.available_from,
        area: formData.area.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
        gender_preference: formData.gender_preference,
        deposit_amount: formData.deposit_amount ? parseFloat(formData.deposit_amount) : undefined,
        monthly_rent: parseFloat(formData.monthly_rent),
      };

      console.log('Submitting room data:', roomData);
      await roomService.createRoom(roomData, user.id);
      setSuccess(true);
      
      // Redirect to rooms page after a short delay
      setTimeout(() => {
        navigate("/rooms");
      }, 2000);
    } catch (error) {
      console.error('Room creation error:', error);
      setError(error instanceof Error ? error.message : "Failed to create room");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-8">
          <div className="max-w-md mx-auto text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4">Room Posted Successfully!</h1>
            <p className="text-muted-foreground mb-6">
              Your room has been added to our platform. Redirecting to rooms page...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold mb-4">Post Your Room</h1>
            <p className="text-muted-foreground">
              List your property and connect with potential tenants
            </p>
          </div>

          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2 text-primary" />
                Room Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Room Title</label>
                    <Input 
                      placeholder="e.g., Spacious PG Room in Koramangala"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Room Type</label>
                      <Select value={formData.type} onValueChange={(value: "PG" | "Shared Flat" | "Private Room" | "Hostel") => setFormData(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select room type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PG">PG Room</SelectItem>
                          <SelectItem value="Shared Flat">Shared Flat</SelectItem>
                          <SelectItem value="Private Room">Private Room</SelectItem>
                          <SelectItem value="Hostel">Hostel Room</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Monthly Rent (₹)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input 
                          type="number"
                          placeholder="12000"
                          className="pl-10"
                          value={formData.monthly_rent}
                          onChange={(e) => setFormData(prev => ({ ...prev, monthly_rent: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Area, City (e.g., Koramangala, Bangalore)"
                        className="pl-10"
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea 
                      placeholder="Describe your room, nearby facilities, rules, etc."
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Preferences */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Preferences</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Gender Preference</label>
                      <Select value={formData.gender_preference} onValueChange={(value: "Male" | "Female" | "Any") => setFormData(prev => ({ ...prev, gender_preference: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select preference" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Male only</SelectItem>
                          <SelectItem value="Female">Female only</SelectItem>
                          <SelectItem value="Any">Any</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Contact Number</label>
                      <Input 
                        type="tel"
                        placeholder="e.g., 9876543210"
                        value={formData.contact_number}
                        onChange={(e) => setFormData(prev => ({ ...prev, contact_number: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Available From</label>
                      <Input 
                        type="date"
                        value={formData.available_from}
                        onChange={(e) => setFormData(prev => ({ ...prev, available_from: e.target.value }))}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        When will this room be available for tenants?
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Deposit Amount (₹)</label>
                      <Input 
                        type="number"
                        placeholder="Optional"
                        value={formData.deposit_amount}
                        onChange={(e) => setFormData(prev => ({ ...prev, deposit_amount: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Area</label>
                      <Input 
                        placeholder="e.g., Koramangala"
                        value={formData.area}
                        onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">City</label>
                      <Input 
                        placeholder="e.g., Bangalore"
                        value={formData.city}
                        onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">State</label>
                      <Input 
                        placeholder="e.g., Karnataka"
                        value={formData.state}
                        onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Pincode</label>
                      <Input 
                        placeholder="e.g., 560034"
                        value={formData.pincode}
                        onChange={(e) => setFormData(prev => ({ ...prev, pincode: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Amenities</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {amenityOptions.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox 
                          id={amenity}
                          checked={formData.amenities.includes(amenity)}
                          onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                        />
                        <label htmlFor={amenity} className="text-sm">
                          {amenity}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Photos Upload */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Photos</h3>
                  
                  <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">
                      Upload photos of your room (max 10 photos)
                    </p>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={openFileSelector}
                      disabled={selectedImages.length >= 10}
                    >
                      Choose Photos
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      {selectedImages.length}/10 photos selected
                    </p>
                  </div>

                  {/* Image Previews */}
                  {imageUrls.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {imageUrls.map((url, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={url}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-6 border-t">
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-primary hover:opacity-90" 
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Posting Room...
                      </>
                    ) : (
                      'Post My Room'
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    By posting, you agree to our terms and conditions
                  </p>
                  
                  {/* Form Status */}
                  <div className="mt-4 text-center">
                    <p className="text-sm text-muted-foreground">
                      {selectedImages.length > 0 ? `📸 ${selectedImages.length} photo(s) selected` : '📸 No photos selected (optional)'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formData.amenities.length > 0 ? `🏠 ${formData.amenities.length} amenity(ies) selected` : '🏠 No amenities selected'}
                    </p>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PostRoom;