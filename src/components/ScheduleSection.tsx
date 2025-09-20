import React from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const ScheduleSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Schedule Your Post Whenever You Want
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Expand your content automatically to increase your daily web visitors. Set the time to post automatically.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700">Quick Time Post</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700">Set Multiple Post</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700">Timezone Support</span>
              </div>
            </div>

            <button className="mt-8 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              Learn More Scheduling Feature →
            </button>
          </div>

          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl">
              <div className="flex space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-800">Content Calendar</h3>
                  <Calendar size={20} className="text-gray-600" />
                </div>
                
                <div className="grid grid-cols-7 gap-2 mb-4 text-xs text-gray-500">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-medium">{day}</div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 5;
                    const isCurrentMonth = day > 0 && day <= 30;
                    const hasPost = [5, 8, 12, 15, 22, 28].includes(day);
                    
                    return (
                      <div
                        key={i}
                        className={`aspect-square flex items-center justify-center text-xs rounded
                          ${isCurrentMonth ? 'text-gray-800' : 'text-gray-300'}
                          ${hasPost ? 'bg-blue-100 text-blue-600 font-semibold' : ''}
                        `}
                      >
                        {isCurrentMonth ? day : ''}
                        {hasPost && <div className="absolute w-1 h-1 bg-blue-500 rounded-full mt-3"></div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;