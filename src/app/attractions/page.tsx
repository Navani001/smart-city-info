"use client";

import { useState, useMemo, useEffect } from 'react';
import SearchFilter, { FilterState } from '@/components/SearchFilter/SearchFilter';
import { Star, MapPin, Clock, Ticket, Camera, Users, Heart, X } from 'lucide-react';
import { Modals } from '@/components/modal';
import { getRequest } from '@/utils/axios';

interface Attraction {
  id: number;
  name: string;
  rating: number;
  address: string;
  distance: string;
  category: string;
  openingHours: string;
  entryFee: string;
  description: string;
  highlights: string[];
  bestTime: string;
  visitors: string;
  imageUrl: string;
}

interface AttractionResponse {
  message: {
    data: Attraction[];
  };
}

const attractionsData: Attraction[] = [
  {
    id: 1,
    name: "Heritage Museum",
    rating: 4.7,
    address: "45 Museum Road, Cultural District",
    distance: "2.0 km",
    category: "Museum",
    openingHours: "9:00 AM - 6:00 PM",
    entryFee: "$10",
    bestTime: "Morning",
    visitors: "50K+ annually",
    description: "Explore the rich cultural heritage and history with rare artifacts, interactive exhibits, and guided tours.",
    highlights: ["Ancient Artifacts", "Interactive Exhibits", "Guided Tours", "Gift Shop", "Cafeteria"],
    imageUrl: "https://images.unsplash.com/photo-1565301660306-29e08751cc53?w=800&q=80"
  },
  {
    id: 2,
    name: "Central Park & Gardens",
    rating: 4.8,
    address: "Green Avenue, City Center",
    distance: "1.5 km",
    category: "Park",
    openingHours: "5:00 AM - 9:00 PM",
    entryFee: "Free",
    bestTime: "Evening",
    visitors: "100K+ monthly",
    description: "Beautiful urban oasis featuring lush gardens, walking trails, playgrounds, and stunning lake views perfect for families.",
    highlights: ["Botanical Garden", "Lake", "Jogging Track", "Children's Play Area", "Picnic Spots"],
    imageUrl: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=800&q=80"
  },
  {
    id: 3,
    name: "Sky Tower Observatory",
    rating: 4.9,
    address: "100 Tower Street, Downtown",
    distance: "3.8 km",
    category: "Landmark",
    openingHours: "10:00 AM - 10:00 PM",
    entryFee: "$25",
    bestTime: "Sunset",
    visitors: "75K+ annually",
    description: "Iconic landmark offering breathtaking 360-degree city views from the observation deck with restaurant and souvenir shop.",
    highlights: ["Observation Deck", "Sky Restaurant", "Night Views", "Photography Spot", "Souvenir Shop"],
    imageUrl: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=800&q=80"
  },
  {
    id: 4,
    name: "Aquatic World",
    rating: 4.6,
    address: "22 Ocean Boulevard, Marina District",
    distance: "5.2 km",
    category: "Aquarium",
    openingHours: "9:30 AM - 7:00 PM",
    entryFee: "$20",
    bestTime: "Afternoon",
    visitors: "80K+ annually",
    description: "Fascinating marine life experience with diverse aquatic species, interactive touch pools, and educational shows.",
    highlights: ["Shark Tunnel", "Dolphin Show", "Touch Pools", "Coral Reef", "Educational Programs"],
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
  },
  {
    id: 5,
    name: "Adventure Theme Park",
    rating: 4.7,
    address: "789 Fun Lane, Entertainment Zone",
    distance: "8.0 km",
    category: "Theme Park",
    openingHours: "10:00 AM - 8:00 PM",
    entryFee: "$35",
    bestTime: "Full Day",
    visitors: "150K+ annually",
    description: "Thrilling amusement park with exciting rides, water attractions, live entertainment, and family-friendly activities.",
    highlights: ["Roller Coasters", "Water Rides", "Live Shows", "Food Courts", "Arcade Games"],
    imageUrl: "https://images.unsplash.com/photo-1561362593-8ffc31f21a17?w=800&q=80"
  },
  {
    id: 6,
    name: "Art Gallery Contemporary",
    rating: 4.5,
    address: "156 Arts Street, Cultural Hub",
    distance: "3.5 km",
    category: "Gallery",
    openingHours: "11:00 AM - 7:00 PM",
    entryFee: "$8",
    bestTime: "Weekdays",
    visitors: "30K+ annually",
    description: "Modern art gallery showcasing contemporary artworks, rotating exhibitions, and local artist collections.",
    highlights: ["Modern Art", "Rotating Exhibits", "Artist Workshops", "Sculpture Garden", "Art Store"],
    imageUrl: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800&q=80"
  },
  {
    id: 7,
    name: "Historical Fort",
    rating: 4.8,
    address: "234 Heritage Road, Old Town",
    distance: "6.5 km",
    category: "Historical Site",
    openingHours: "8:00 AM - 5:00 PM",
    entryFee: "$12",
    bestTime: "Morning",
    visitors: "60K+ annually",
    description: "Ancient fort with magnificent architecture, historical significance, and panoramic views of the city and surroundings.",
    highlights: ["Ancient Architecture", "Museum", "Light & Sound Show", "Photography", "Heritage Walk"],
    imageUrl: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800&q=80"
  },
  {
    id: 8,
    name: "Botanical Paradise",
    rating: 4.6,
    address: "90 Nature Trail, Green Belt",
    distance: "4.8 km",
    category: "Garden",
    openingHours: "6:00 AM - 6:00 PM",
    entryFee: "$5",
    bestTime: "Morning",
    visitors: "40K+ annually",
    description: "Serene botanical garden with exotic plant species, themed gardens, butterfly house, and meditation zones.",
    highlights: ["Exotic Plants", "Butterfly House", "Meditation Zone", "Nature Trails", "Photography Spots"],
    imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80"
  }
];

export default function AttractionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    rating: 'all',
    distance: 'all',
    sortBy: 'relevance',
  });
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [attractions, setAttractions] = useState<Attraction[]>(attractionsData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAttractions = async () => {
      try {
        setLoading(true);
        const response = await getRequest<AttractionResponse>('/attraction') as any;
        
        console.log('API Response:', response);
        console.log('Attractions data:', response?.message?.data);
        
        if (response?.message?.data && Array.isArray(response.message.data)) {
          // Transform the data to match the expected format
          const transformedData = response.message.data.map((item: any) => ({
            ...item,
            highlights: Array.isArray(item.highlights) ? item.highlights : 
                       (item.highlights ? JSON.parse(item.highlights) : []),
            distance: item.distance || '0 km'
          }));
          
          console.log('Transformed data:', transformedData);
          setAttractions(transformedData);
          setError(null);
        } else {
          console.log('No data found in response, using fallback data');
          setAttractions(attractionsData);
        }
      } catch (err) {
        console.error('Failed to fetch attractions:', err);
        setError('Failed to load attractions. Using cached data.');
        // Keep using the default attractionsData as fallback
        setAttractions(attractionsData);
      } finally {
        setLoading(false);
      }
    };

    fetchAttractions();
  }, []);

  const filteredAttractions = useMemo(() => {
    if (!attractions || attractions.length === 0) {
      return [];
    }

    let result = attractions.filter(attraction => {
      const matchesSearch = searchQuery === '' || 
        attraction.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.category?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRating = filters.rating === 'all' || 
        attraction.rating >= parseFloat(filters.rating);

      const matchesDistance = filters.distance === 'all' || 
        parseFloat(attraction.distance || '0') <= parseFloat(filters.distance);

      return matchesSearch && matchesRating && matchesDistance;
    });

    if (filters.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'distance') {
      result.sort((a, b) => parseFloat(a.distance || '0') - parseFloat(b.distance || '0'));
    } else if (filters.sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [searchQuery, filters, attractions]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const handleCardClick = (attraction: Attraction) => {
    setSelectedAttraction(attraction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAttraction(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Tourist Attractions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover amazing places and experiences in your city
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-400 dark:border-yellow-600 rounded-lg">
            <p className="text-yellow-800 dark:text-yellow-300">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Search and Filters */}
            <div className="mb-8">
              <SearchFilter
                onSearch={setSearchQuery}
                onFilterChange={setFilters}
                categories={['Museum', 'Park', 'Landmark', 'Aquarium', 'Theme Park', 'Gallery', 'Historical Site']}
              />
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-400">
                Found <span className="font-semibold text-gray-900 dark:text-white">{filteredAttractions.length}</span> attractions
              </p>
            </div>

            {/* Attractions Grid */}
            {filteredAttractions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAttractions.map((attraction) => (
              <div
                key={attraction.id}
                onClick={() => handleCardClick(attraction)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl 
                         transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={attraction.imageUrl} 
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => toggleFavorite(attraction.id, e)}
                    className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                             hover:scale-110 transition-transform duration-200"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(attraction.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    />
                  </button>
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                rounded-full text-sm font-medium">
                    {attraction.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  {/* Header */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 
                                 group-hover:text-purple-600 dark:group-hover:text-purple-400 
                                 transition-colors">
                      {attraction.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {attraction.rating}
                        </span>
                      </div>
                      <span className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                        {attraction.distance}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                    {attraction.description}
                  </p>

                  {/* Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Ticket className="w-4 h-4 text-green-500" />
                        <span className="text-gray-600 dark:text-gray-400">{attraction.entryFee}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-gray-600 dark:text-gray-400 text-xs">{attraction.openingHours}</span>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-3 h-3 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-400 line-clamp-1">{attraction.address}</span>
                  </div>
                  
                  {/* Click to view more */}
                  <div className="pt-2 text-center">
                    <span className="text-purple-600 dark:text-purple-400 text-sm font-medium">
                      Click to view details →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <Camera className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No attractions found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
          </>
        )}

        {/* Modal for Attraction Details */}
        {selectedAttraction && (
          <Modals
            isopen={isModalOpen}
            onClose={handleCloseModal}
            size="xl"
            modalClassName="max-w-4xl"
            ModalContents={
              <div className="space-y-6">
                {/* Modal Header with Image */}
                <div className="relative h-64 -mx-4 -mt-4 mb-4 overflow-hidden rounded-t-2xl">
                  <img 
                    src={selectedAttraction.imageUrl} 
                    alt={selectedAttraction.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                       rounded-full text-sm font-medium mb-2">
                          {selectedAttraction.category}
                        </span>
                        <h2 className="text-3xl font-bold text-white mb-1">
                          {selectedAttraction.name}
                        </h2>
                        <div className="flex items-center space-x-3 text-white/90">
                          <div className="flex items-center space-x-1">
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{selectedAttraction.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{selectedAttraction.distance}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => toggleFavorite(selectedAttraction.id, e)}
                        className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                                 hover:scale-110 transition-transform duration-200"
                      >
                        <Heart
                          className={`w-6 h-6 ${
                            favorites.includes(selectedAttraction.id)
                              ? 'fill-red-500 text-red-500'
                              : 'text-gray-600 dark:text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    About
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {selectedAttraction.description}
                  </p>
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Opening Hours</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedAttraction.openingHours}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Ticket className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Entry Fee</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedAttraction.entryFee}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Users className="w-5 h-5 text-orange-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Visitors</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedAttraction.visitors}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-5 h-5 text-purple-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Best Time</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedAttraction.bestTime}</p>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Highlights
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAttraction.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 
                                 dark:text-purple-300 rounded-lg text-sm font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Location
                  </h3>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300">{selectedAttraction.address}</span>
                  </div>
                </div>
              </div>
            }
          />
        )}
      </div>
    </div>
  );
}
