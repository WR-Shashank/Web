import React from 'react';
import { Users } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-r from-sky-400 to-blue-500 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Grow your brand presence on social media
          </h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            Join over 10,000+ businesses already using our platform to boost their social media engagement and reach.
          </p>
          
          <div className="flex justify-center mb-8">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white bg-opacity-20 rounded-full p-2">
                  <Users size={20} className="text-white" />
                </div>
              ))}
            </div>
          </div>
          
          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors">
            Get your followers
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;