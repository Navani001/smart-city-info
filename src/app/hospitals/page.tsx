"use client";

import { useState, useMemo, useEffect } from 'react';
import SearchFilter, { FilterState } from '@/components/SearchFilter/SearchFilter';
import { Star, MapPin, Phone, Clock, Stethoscope, Users, Activity, Heart, Building2 } from 'lucide-react';
import { Modals } from '@/components/modal';
import { getRequest } from '@/utils/axios';

interface Hospital {
  id: number;
  cityId?: number;
  type: string;
  name: string;
  rating: number;
  address: string;
  distance: string;
  phone: string;
  website?: string | null;
  description: string;
  imageUrl: string;
  openingHours?: string | null;
  category?: string | null;
  entryFee?: string | null;
  bestTime?: string | null;
  visitors?: string | null;
  highlights?: string | null;
  schoolType?: string | null;
  established?: string | null;
  students?: string | null;
  facilities?: string | null;
  emergency: string;
  hospitalType: string;
  beds: string;
  availability: string;
  specialties: string[];
  createdAt?: string;
  updatedAt?: string;
}

interface HospitalResponse {
  message: {
    data: Hospital[];
  };
}

export default function HospitalsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    rating: 'all',
    distance: 'all',
    sortBy: 'relevance',
  });
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch hospitals from API
  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getRequest<HospitalResponse>('/hostipal');
        // The axios interceptor returns response.data directly
        if ((response as any)?.message?.data) {
          setHospitals((response as any).message.data);
        }
      } catch (err) {
        console.error('Error fetching hospitals:', err);
        setError('Failed to load hospitals. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchHospitals();
  }, []);

  const filteredHospitals = useMemo(() => {
    let result = hospitals.filter((hospital: Hospital) => {
      const matchesSearch = searchQuery === '' || 
        hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hospital.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hospital.specialties.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesRating = filters.rating === 'all' || 
        hospital.rating >= parseFloat(filters.rating);

      const matchesDistance = filters.distance === 'all' || 
        parseFloat(hospital.distance) <= parseFloat(filters.distance);

      return matchesSearch && matchesRating && matchesDistance;
    });

    if (filters.sortBy === 'rating') {
      result.sort((a: Hospital, b: Hospital) => b.rating - a.rating);
    } else if (filters.sortBy === 'distance') {
      result.sort((a: Hospital, b: Hospital) => parseFloat(a.distance) - parseFloat(b.distance));
    } else if (filters.sortBy === 'name') {
      result.sort((a: Hospital, b: Hospital) => a.name.localeCompare(b.name));
    }

    return result;
  }, [searchQuery, filters, hospitals]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const handleCardClick = (hospital: Hospital) => {
    setSelectedHospital(hospital);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedHospital(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Healthcare Directory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Find trusted hospitals and healthcare facilities near you
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="mb-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-3">
            <Activity className="w-8 h-8 animate-pulse" />
            <div>
              <h3 className="text-xl font-bold mb-1">Emergency Services</h3>
              <p className="text-sm opacity-90">
                For immediate medical assistance, call emergency hotline: 
                <a href="tel:911" className="font-bold ml-2 underline hover:opacity-80">911</a>
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchFilter
            onSearch={setSearchQuery}
            onFilterChange={setFilters}
            categories={['Multi-Specialty', 'General Hospital', 'Super Specialty', 'Specialty Center']}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Found <span className="font-semibold text-gray-900 dark:text-white">{filteredHospitals.length}</span> hospitals
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading hospitals...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="text-red-500 mb-4">
              <Activity className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Error Loading Hospitals
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{error}</p>
          </div>
        ) : filteredHospitals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map((hospital: Hospital) => (
              <div
                key={hospital.id}
                onClick={() => handleCardClick(hospital)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl 
                         transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={hospital.imageUrl} 
                    alt={hospital.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => toggleFavorite(hospital.id, e)}
                    className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                             hover:scale-110 transition-transform duration-200"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(hospital.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    />
                  </button>
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                rounded-full text-sm font-medium flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-green-500" />
                    <span>{hospital.availability}</span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  {/* Header */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 
                                 group-hover:text-green-600 dark:group-hover:text-green-400 
                                 transition-colors">
                      {hospital.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {hospital.rating}
                        </span>
                      </div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                        {hospital.distance}
                      </span>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 
                                   dark:text-green-300 rounded-full text-xs font-medium">
                      {hospital.hospitalType}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                    {hospital.description}
                  </p>

                  {/* Info */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600 dark:text-gray-400">{hospital.beds} beds</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-red-500" />
                      <span className="text-red-600 dark:text-red-400 text-xs font-medium">Emergency</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-3 h-3 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-400 line-clamp-1">{hospital.address}</span>
                  </div>

                  {/* Click to view more */}
                  <div className="pt-2 text-center">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">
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
              <Stethoscope className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No hospitals found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Modal for Hospital Details */}
        {selectedHospital && (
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
                    src={selectedHospital.imageUrl} 
                    alt={selectedHospital.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block px-3 py-1 bg-white/90 dark:bg-gray-800/90 
                                       rounded-full text-sm font-medium mb-2">
                          {selectedHospital.hospitalType}
                        </span>
                        <h2 className="text-3xl font-bold text-white mb-1">
                          {selectedHospital.name}
                        </h2>
                        <div className="flex items-center space-x-3 text-white/90">
                          <div className="flex items-center space-x-1">
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{selectedHospital.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{selectedHospital.distance}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{selectedHospital.availability}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => toggleFavorite(selectedHospital.id, e)}
                        className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full 
                                 hover:scale-110 transition-transform duration-200"
                      >
                        <Heart
                          className={`w-6 h-6 ${
                            favorites.includes(selectedHospital.id)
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
                    About the Hospital
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {selectedHospital.description}
                  </p>
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Building2 className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Hospital Type</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedHospital.hospitalType}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Stethoscope className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Bed Capacity</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedHospital.beds} beds</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-5 h-5 text-purple-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Availability</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedHospital.availability}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="w-5 h-5 text-red-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">Distance</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 ml-7">{selectedHospital.distance}</p>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Medical Specialties
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedHospital.specialties && selectedHospital.specialties.length > 0 ? (
                      selectedHospital.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 
                                   dark:text-green-300 rounded-lg text-sm font-medium"
                        >
                          {specialty}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400">No specialties listed</p>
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
                        <p className="text-gray-600 dark:text-gray-300">{selectedHospital.address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white mb-1">General Inquiries</p>
                        <a
                          href={`tel:${selectedHospital.phone}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {selectedHospital.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                      <Activity className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-red-900 dark:text-red-200 mb-1">Emergency Hotline</p>
                        <a
                          href={`tel:${selectedHospital.emergency}`}
                          className="text-red-600 dark:text-red-400 hover:underline font-bold text-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {selectedHospital.emergency}
                        </a>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">Available 24/7</p>
                      </div>
                    </div>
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
