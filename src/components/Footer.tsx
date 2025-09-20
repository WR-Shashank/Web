import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'Product',
      links: ['Landing page', 'Features', 'Documentation', 'Referral program', 'Pricing'],
    },
    {
      title: 'Services',
      links: ['Documentation', 'Design', 'Themes', 'Illustrations', 'UI Kit'],
    },
    {
      title: 'Company',
      links: ['About', 'Terms', 'Privacy Policy', 'Careers'],
    },
    {
      title: 'More',
      links: ['Documentation', 'License', 'Changelog'],
    },
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold mb-4">ehya</div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Build a modern and creative website with creasoft
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            Copyright © 2024 Creative Soft Kang.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;