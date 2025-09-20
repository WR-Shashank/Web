import React from 'react';
import DashboardMockup from './DashboardMockup';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 px-6 py-20">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              We help you grow your business faster
            </h1>
            <p className="text-xl text-sky-100 mb-8 leading-relaxed">
              Track the best hashtag analytics platform to expand your business and reach more people across Indonesia
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors">
                Get started today
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Get a free demo
              </button>
            </div>
          </div>
          
          <div className="relative">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;