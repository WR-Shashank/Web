import React from 'react';
import { Hash, BarChart3, MapPin, TrendingUp } from 'lucide-react';

const TrackingSection: React.FC = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'Hashtag Growth',
      description: 'Track hashtag growth from daily content you post',
      color: 'bg-red-500',
    },
    {
      icon: Hash,
      title: 'Influencers by Hashtag',
      description: 'Identify the most engaged hashtag by your influencer',
      color: 'bg-blue-500',
    },
    {
      icon: TrendingUp,
      title: 'Most Influential Post',
      description: 'See the most influential posts by your hashtag analytics',
      color: 'bg-yellow-500',
    },
    {
      icon: MapPin,
      title: 'Hashtag Location',
      description: 'Get your audience from location-based hashtag',
      color: 'bg-green-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Track any hashtag(s) Performance
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Monitor hashtag performance and track the engagement over time. 
            Choose visibility within click and preview.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrackingSection;