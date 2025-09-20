import React from 'react';
import { Slack, Chrome } from 'lucide-react';

const TrustedBy: React.FC = () => {
  const companies = [
    { name: 'Slack', icon: Slack },
    { name: 'Netflix', icon: null },
    { name: 'Google', icon: Chrome },
    { name: 'Airbnb', icon: null },
    { name: 'Uber', icon: null },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center space-x-2">
              {company.icon ? (
                <company.icon size={24} className="text-gray-400" />
              ) : (
                <div className="w-6 h-6 bg-gray-300 rounded"></div>
              )}
              <span className="text-gray-400 font-medium text-lg">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;