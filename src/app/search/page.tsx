"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Star, MapPin, School, Hospital, Landmark, Filter, Heart } from 'lucide-react';
import { getRequest } from '@/utils/axios';

interface City {
  id: number;
  name: string;
  state: string;
  country: string;
}

interface SearchResult {
  id: number;
  name: string;
  type: 'ATTRACTION' | 'SCHOOL' | 'HOSPITAL';
  rating: number;
  address: string;
  distance: string;
  description: string;
  imageUrl: string;
  phone: string | null;
  website: string | null;
  openingHours: string | null;
  category: string | null;
  entryFee: string | null;
  bestTime: string | null;
  visitors: string | null;
  highlights: string[] | null;
  schoolType: string | null;
  established: string | null;
  students: string | null;
  facilities: string[] | null;
  emergency: string | null;
  hospitalType: string | null;
  beds: string | null;
  availability: string | null;
  specialties: string[] | null;
  cityId: number;
  city: City;
}

interface SearchResponse {
  success: boolean;
  count: number;
  data: SearchResult[];
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const cityIdFromUrl = searchParams.get('cityId');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCityId, setSelectedCityId] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('relevance');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize cityId from URL or localStorage
  useEffect(() => {
    const cityId = cityIdFromUrl || localStorage.getItem('userCity') || '';
    setSelectedCityId(cityId);

    // Listen for storage changes (when city is selected in modal)
    const handleStorageChange = () => {
      const newCityId = localStorage.getItem('userCity') || '';
      setSelectedCityId(newCityId);
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check for custom event (for same-window updates)
    const handleCityChange = (e: CustomEvent) => {
      const newCityId = e.detail.cityId || '';
      setSelectedCityId(newCityId);
    };

    window.addEventListener('cityChanged' as any, handleCityChange as any);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cityChanged' as any, handleCityChange as any);
    };
  }, [cityIdFromUrl]);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);
  // Fetch search results from API
  useEffect(() => {
    const fetchResults = async () => {
      // Don't fetch if no city is selected
      if (!selectedCityId) {
        setResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Build query parameters
        const params = new URLSearchParams();
        if (debouncedSearchQuery) params.append('search', debouncedSearchQuery);
        if (selectedType !== 'all') params.append('type', selectedType.toUpperCase());
        if (selectedCityId) params.append('cityId', selectedCityId);

        const response = await getRequest<SearchResponse>(`/search?${params.toString()}`) as unknown as SearchResponse;
        
        if (response.success) {
          let data = [...response.data];

          // Apply sorting
          if (sortBy === 'rating') {
            data.sort((a, b) => b.rating - a.rating);
          } else if (sortBy === 'distance') {
            data.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
          } else if (sortBy === 'name') {
            data.sort((a, b) => a.name.localeCompare(b.name));
          }

          setResults(data);
        }
      } catch (err) {
        console.error('Error fetching search results:', err);
        setError('Failed to fetch search results. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [debouncedSearchQuery, selectedType, selectedCityId, sortBy]);

  const getTypeIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    switch (lowerType) {
      case 'school': return School;
      case 'hospital': return Hospital;
      case 'attraction': return Landmark;
      default: return MapPin;
    }
  };

  const getTypeColor = (type: string) => {
    const lowerType = type.toLowerCase();
    switch (lowerType) {
      case 'school': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30';
      case 'hospital': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30';
      case 'attraction': return 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30';
    }
  };

  const getTypeLink = (type: string, id: number) => {
    const lowerType = type.toLowerCase();
    switch (lowerType) {
      case 'school': return '/schools';
      case 'hospital': return '/hospitals';
      case 'attraction': return '/attractions';
      default: return '/';
    }
  };

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Search Everything
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Find schools, hospitals, and tourist attractions in one place
          </p>
          
          {/* Active City Filter Badge */}
          {/* {selectedCityId && results.length > 0 && results[0]?.city && (
            <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 
                          rounded-full text-blue-600 dark:text-blue-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Showing results for: <strong>{results[0].city.name}, {results[0].city.state}</strong></span>
              <button
                onClick={() => setSelectedCityId('')}
                className="ml-2 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-1 transition-colors"
                title="Clear city filter"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )} */}
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for schools, hospitals, attractions, or addresses..."
              className="w-full pl-14 pr-4 py-4 rounded-lg border border-gray-300 dark:border-gray-600 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       placeholder:text-gray-400 dark:placeholder:text-gray-500
                       transition-all duration-200"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Filter className="w-4 h-4 inline mr-1" />
                Filter by Type
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'all', label: 'All' },
                  { value: 'school', label: 'Schools' },
                  { value: 'hospital', label: 'Hospitals' },
                  { value: 'attraction', label: 'Attractions' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedType(option.value)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200
                             ${selectedType === option.value
                               ? 'bg-blue-600 text-white'
                               : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                             }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         transition-all duration-200"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Highest Rating</option>
                <option value="distance">Nearest First</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <Search className="w-16 h-16 mx-auto animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Loading...
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Searching for results
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-16 bg-red-50 dark:bg-red-900/20 rounded-xl">
            <div className="text-red-600 dark:text-red-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-red-900 dark:text-red-200 mb-2">
              Error
            </h3>
            <p className="text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Results Count */}
        {!loading && !error && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              Found <span className="font-semibold text-gray-900 dark:text-white">{results.length}</span> results
            </p>
          </div>
        )}

        {/* Results Grid */}
        {!loading && !error && !selectedCityId ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <MapPin className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Please select a city
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Choose a city from the search to view results
            </p>
          </div>
        ) : !loading && !error && results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result) => {
              const Icon = getTypeIcon(result.type);
              return (
                <a
                  key={result.id}
                  href={getTypeLink(result.type, result.id)}
                  className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl 
                           transition-all duration-300 overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={result.imageUrl} 
                      alt={result.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={(e) => toggleFavorite(result.id, e)}
                      className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                               hover:scale-110 transition-transform duration-200"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(result.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      />
                    </button>
                    <div className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getTypeColor(result.type)}`}>
                      <Icon className="w-4 h-4" />
                      <span className="capitalize">{result.type.toLowerCase()}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    {/* Header */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 
                                   group-hover:text-blue-600 dark:group-hover:text-blue-400 
                                   transition-colors">
                        {result.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {result.rating}
                          </span>
                        </div>
                        <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                          {result.distance}
                        </span>
                      </div>
                    </div>

                    {/* City */}
                    <div className="flex items-center space-x-1 text-xs">
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-700 dark:text-gray-300">
                        {result.city.name}, {result.city.state}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                      {result.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-start space-x-2 text-xs">
                      <MapPin className="w-3 h-3 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-400 line-clamp-1">{result.address}</span>
                    </div>

                    {/* View details */}
                    <div className="pt-2 text-center">
                      <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">
                        View details →
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : !loading && !error ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No results found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try different keywords or adjust your filters
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
