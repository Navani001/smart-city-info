"use client";

import Link from 'next/link';
import { School, Hospital, Landmark, ArrowRight, Star, Users, MapPin, TrendingUp } from 'lucide-react';
import SearchPage from './search/page';
import { useState, useEffect } from 'react';
import { Modals } from '@/components/modal';
import { SelectComponent } from '@/components/select';
import { Button } from '@heroui/react';
import { getRequest } from '@/utils/axios';

interface City {
  id: number;
  name: string;
  state: string;
  country: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface CityResponse {
  message: {
    data: City[];
  };
}

export default function Home1() {
  const [showCityModal, setShowCityModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch cities from API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setLoading(true);
        const response = await getRequest<CityResponse>('/city') as unknown as CityResponse;
        if (response.message?.data) {
          setCities(response.message.data);
        }
      } catch (error) {
        console.error('Error fetching cities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, []);

  useEffect(() => {
    // Check if user has already selected a city
    const storedCity = localStorage.getItem('userCity');
    if (!storedCity) {
      setShowCityModal(true);
    } else {
      setSelectedCity(storedCity);
    }
  }, []);
useEffect(() => {
 console.log('Selected city changed:', selectedCity);  
}, [selectedCity]);
  const handleCitySubmit = () => {
    if (selectedCity) {
      localStorage.setItem('userCity', selectedCity);
      setShowCityModal(false);
      
      // Dispatch custom event to notify other components
      const event = new CustomEvent('cityChanged', { 
        detail: { cityId: selectedCity } 
      });
      window.dispatchEvent(event);
    }
  };

  const cityOptions = cities.map(city => ({
    key: city.id.toString(),
    label: `${city.name}, ${city.state}`
  }));

  return (
    <>
      <Modals
        isopen={showCityModal}
        onClose={() => {}}
        hideCloseButton={true}
        size="md"
        ModalContents={
          <div className="space-y-6 py-4">
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome to Smart City Portal
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Please select your city to get personalized recommendations
              </p>
            </div>
            {loading ? (
              <p className="text-sm text-gray-500 text-center">Loading cities...</p>
            ) : (
              <SelectComponent
                contents={cityOptions}
                value={selectedCity}
                setValue={setSelectedCity}
                label="Select your city"
              />
            )}
          </div>
        }
        ModalFooterContent={
          <Button
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold"
            onClick={handleCitySubmit}
            isDisabled={!selectedCity}
          >
            Continue
          </Button>
        }
      />
      <SearchPage />
    </>
  );
}



export  function Home() {
  const [cities, setCities] = useState<City[]>([]);
  const [citiesLoading, setCitiesLoading] = useState(false);

  // Fetch cities from API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setCitiesLoading(true);
        const response = await getRequest<CityResponse>('/city') as unknown as CityResponse;
        if (response.message?.data) {
          setCities(response.message.data);
        }
      } catch (error) {
        console.error('Error fetching cities:', error);
      } finally {
        setCitiesLoading(false);
      }
    };

    fetchCities();
  }, []);

  const categories = [
    {
      title: 'Schools',
      description: 'Discover top-rated educational institutions with excellent facilities and faculty.',
      icon: School,
      href: '/schools',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      count: '150+ Schools',
    },
    {
      title: 'Hospitals',
      description: 'Find trusted healthcare facilities with specialized services and expert doctors.',
      icon: Hospital,
      href: '/hospitals',
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600 dark:text-green-400',
      count: '80+ Hospitals',
    },
    {
      title: 'Tourist Attractions',
      description: 'Explore amazing places, historical sites, and entertainment destinations.',
      icon: Landmark,
      href: '/attractions',
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      count: '200+ Attractions',
    },
  ];

  const stats = [
    { icon: MapPin, value: '430+', label: 'Locations' },
    { icon: Users, value: '50K+', label: 'Happy Users' },
    { icon: Star, value: '4.8', label: 'Average Rating' },
    { icon: TrendingUp, value: '98%', label: 'Satisfaction' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 
                          rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium">
              <Star className="w-4 h-4" />
              <span>Your Trusted City Guide</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white 
                         leading-tight">
              Discover Your City's
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Best Places
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore schools, hospitals, and tourist attractions all in one place. 
              Find detailed information, ratings, and reviews to make informed decisions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link
                href="/search"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white 
                         font-semibold rounded-xl hover:shadow-lg hover:scale-105 
                         transition-all duration-200 flex items-center space-x-2"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white 
                         font-semibold rounded-xl border-2 border-gray-200 dark:border-gray-700 
                         hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg 
                         transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center 
                         shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-600 dark:text-blue-400" />
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Choose a category to find the best places in your city
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={category.href}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg 
                         hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} 
                               opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative p-8 space-y-4">
                  {/* Icon */}
                  <div className={`${category.bgColor} w-16 h-16 rounded-xl flex items-center 
                                 justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className={`w-8 h-8 ${category.iconColor}`} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {category.count}
                      </span>
                      <ArrowRight className={`w-5 h-5 ${category.iconColor} 
                                           group-hover:translate-x-2 transition-transform duration-300`} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Explore Cities
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover amazing places in cities across Tamil Nadu
            </p>
          </div>

          {citiesLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading cities...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {cities.map((city) => (
                <div
                  key={city.id}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl 
                           transition-all duration-300 overflow-hidden cursor-pointer"
                >
                  <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-500">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin className="w-16 h-16 text-white/90" />
                    </div>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-gray-800/90 rounded-full">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {city.state}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 
                                   group-hover:text-blue-600 dark:group-hover:text-blue-400 
                                   transition-colors">
                        {city.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {city.country}
                      </p>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {city.description}
                    </p>

                    <div className="pt-4 flex items-center justify-between">
                      <Link
                        href={`/search?cityId=${city.id}`}
                        className="text-blue-600 dark:text-blue-400 text-sm font-medium 
                                 hover:underline flex items-center space-x-1"
                      >
                        <span>Explore {city.name}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 
                        rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Have Feedback or Suggestions?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Help us improve by sharing your thoughts and experiences
            </p>
            <Link
              href="/feedback"
              className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold 
                       rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Share Your Feedback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
