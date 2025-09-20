import React from 'react';
import { Star, User } from 'lucide-react';

const Testimonial: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-8">
              Powering the growth of 100+ business & retailers in Indonesia.
            </h2>
            <p className="text-gray-600 text-lg">
              Join thousands of businesses that trust our platform to grow their social media presence and reach their target audience effectively.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current" size={20} />
              ))}
            </div>
            
            <blockquote className="text-lg text-gray-800 mb-6 leading-relaxed">
              "We have seen a 5x boost in social media engagement after using this platform. 
              The hashtag analytics and scheduling features have transformed our content strategy completely."
            </blockquote>
            
            <div className="flex items-center">
              <div className="bg-gray-300 rounded-full p-3 mr-4">
                <User size={24} className="text-gray-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-800">Arjuun Hart</div>
                <div className="text-gray-600">Marketing Director, TechFlow</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;