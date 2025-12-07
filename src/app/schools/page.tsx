"use client";

import { useState, useMemo, useEffect } from 'react';
import SearchFilter, { FilterState } from '@/components/SearchFilter/SearchFilter';
import { Star, MapPin, Phone, Globe, Award, Users, Heart, GraduationCap } from 'lucide-react';
import { Modals } from '@/components/modal';
import { getRequest } from '@/utils/axios';

interface School {
  id: number;
  cityId?: number;
  type: string;
  name: string;
  rating: number;
  address: string;
  distance: string;
  phone: string;
  website: string | null;
  description: string;
  imageUrl: string;
  openingHours?: string | null;
  category?: string | null;
  entryFee?: string | null;
  bestTime?: string | null;
  visitors?: string | null;
  highlights?: string | null;
  schoolType: string;
  established: string;
  students: string;
  facilities: string[];
  emergency?: string | null;
  hospitalType?: string | null;
  beds?: string | null;
  availability?: string | null;
  specialties?: string[] | null;
  createdAt?: string;
  updatedAt?: string;
}

interface SchoolResponse {
  message: {
    data: School[];
  };
}

export default function SchoolsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    rating: 'all',
    distance: 'all',
    sortBy: 'relevance',
  });
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch schools from API
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getRequest<SchoolResponse>('/schools');
        // The axios interceptor returns response.data directly
        if ((response as any)?.message?.data) {
          setSchools((response as any).message.data);
        }
      } catch (err) {
        console.error('Error fetching schools:', err);
        setError('Failed to load schools. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, []);

  const filteredSchools = useMemo(() => {
    let result = schools.filter((school: School) => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        school.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        school.address.toLowerCase().includes(searchQuery.toLowerCase());

      // Rating filter
      const matchesRating = filters.rating === 'all' || 
        school.rating >= parseFloat(filters.rating);

      // Distance filter
      const matchesDistance = filters.distance === 'all' || 
        parseFloat(school.distance) <= parseFloat(filters.distance);

      return matchesSearch && matchesRating && matchesDistance;
    });

    // Sorting
    if (filters.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'distance') {
      result.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    } else if (filters.sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [searchQuery, filters, schools]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const handleCardClick = (school: School) => {
    setSelectedSchool(school);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSchool(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Schools Directory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover the best educational institutions in your city
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchFilter
            onSearch={setSearchQuery}
            onFilterChange={setFilters}
            categories={['Private', 'Public', 'International']}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Found <span className="font-semibold text-gray-900 dark:text-white">{filteredSchools.length}</span> schools
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading schools...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="text-red-500 mb-4">
              <GraduationCap className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Error Loading Schools
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{error}</p>
          </div>
        ) : filteredSchools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchools.map((school: School) => (
              <div
                key={school.id}
                onClick={() => handleCardClick(school)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl 
                         transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={school.imageUrl} 
                    alt={school.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => toggleFavorite(school.id, e)}
                    className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                             hover:scale-110 transition-transform duration-200"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(school.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    />
                  </button>
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                rounded-full text-sm font-medium">
                    {school.schoolType}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  {/* Header */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 
                                 group-hover:text-blue-600 dark:group-hover:text-blue-400 
                                 transition-colors">
                      {school.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {school.rating}
                        </span>
                      </div>
                      <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                        {school.distance}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                    {school.description}
                  </p>

                  {/* Info Grid */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-green-500" />
                      <span className="text-gray-600 dark:text-gray-400">Est. {school.established}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-purple-500" />
                      <span className="text-gray-600 dark:text-gray-400">{school.students}</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-3 h-3 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-400 line-clamp-1">{school.address}</span>
                  </div>

                  {/* Click to view more */}
                  <div className="pt-2 text-center">
                    <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">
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
              <Award className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No schools found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Modal for School Details */}
        {selectedSchool && (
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
                    src={selectedSchool.imageUrl} 
                    alt={selectedSchool.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                       rounded-full text-sm font-medium mb-2">
                          {selectedSchool.schoolType}
                        </span>
                        <h2 className="text-3xl font-bold text-white mb-1">
                          {selectedSchool.name}
                        </h2>
                        <div className="flex items-center space-x-3 text-white/90">
                          <div className="flex items-center space-x-1">
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{selectedSchool.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{selectedSchool.distance}</span>
                          <span>•</span>
                          <span>Est. {selectedSchool.established}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => toggleFavorite(selectedSchool.id, e)}
                        className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                                 hover:scale-110 transition-transform duration-200"
                      >
                        <Heart
                          className={`w-6 h-6 ${
                            favorites.includes(selectedSchool.id)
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
                    About the School
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {selectedSchool.description}
                  </p>
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <GraduationCap className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">School Type</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedSchool.schoolType}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Award className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Established</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedSchool.established}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Users className="w-5 h-5 text-purple-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Students</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedSchool.students} students</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="w-5 h-5 text-red-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Distance</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedSchool.distance}</p>
                  </div>
                </div>

                {/* Facilities */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Facilities & Amenities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSchool.facilities && selectedSchool.facilities.length > 0 ? (
                      selectedSchool.facilities.map((facility, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 
                                   dark:text-blue-300 rounded-lg text-sm font-medium"
                        >
                          {facility}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400">No facilities listed</p>
                    )}
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white mb-1">Address</p>
                        <p className="text-gray-600 dark:text-gray-300">{selectedSchool.address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white mb-1">Phone</p>
                        <a
                          href={`tel:${selectedSchool.phone}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {selectedSchool.phone}
                        </a>
                      </div>
                    </div>

                    {selectedSchool.website && (
                      <div className="flex items-start space-x-3">
                        <Globe className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white mb-1">Website</p>
                          <a
                            href={`https://${selectedSchool.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {selectedSchool.website}
                          </a>
                        </div>
                      </div>
                    )}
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
