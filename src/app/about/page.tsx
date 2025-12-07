"use client";

import { Target, Users, Award, Heart, TrendingUp, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide comprehensive and accurate information about city resources, making urban life easier and more accessible for everyone.',
    },
    {
      icon: Heart,
      title: 'Community First',
      description: 'We believe in building strong communities by connecting people with essential services and beautiful places in their city.',
    },
    {
      icon: Shield,
      title: 'Trust & Accuracy',
      description: 'All information is verified and regularly updated to ensure you get reliable and current details about every location.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'We continuously expand our database and improve our features based on user feedback and community needs.',
    },
  ];

  const stats = [
    { value: '430+', label: 'Listed Locations' },
    { value: '50K+', label: 'Active Users' },
    { value: '4.8', label: 'Average Rating' },
    { value: '15+', label: 'Categories' },
  ];

  const team = [
    { name: 'Development Team', role: 'Building the platform' },
    { name: 'Content Team', role: 'Verifying information' },
    { name: 'Support Team', role: 'Helping users' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About SmartCity Portal
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Your trusted companion for discovering and exploring the best places in your city. 
            We connect you with schools, hospitals, tourist attractions, and much more.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg"
              >
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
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

      {/* Values Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg 
                         hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg 
                                  flex items-center justify-center">
                      <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16 bg-white dark:bg-gray-800 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
            <p>
              SmartCity Portal was born from a simple idea: make it easier for people to discover 
              and access essential services in their city. We noticed that finding reliable information 
              about schools, hospitals, and attractions was often scattered across multiple sources 
              and sometimes outdated.
            </p>
            <p>
              Our team of dedicated professionals worked tirelessly to create a centralized platform 
              where users could find everything they need in one place. We focus on accuracy, user 
              experience, and continuous improvement based on community feedback.
            </p>
            <p>
              Today, SmartCity Portal serves thousands of users daily, helping them make informed 
              decisions about education, healthcare, and leisure activities. We're proud to be a 
              trusted resource for our community and continue to expand our services to better 
              serve you.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 
                              rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
