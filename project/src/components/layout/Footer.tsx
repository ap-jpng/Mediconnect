import React from 'react';
import { Heart, Shield, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-primary-400" />
              <span className="text-2xl font-bold text-white">MediConnect</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your trusted AI-powered health information portal. Get verified medical information, 
              emergency guidance, and health insights all in one secure platform.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Shield className="h-4 w-4 text-secondary-400" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Globe className="h-4 w-4 text-secondary-400" />
                <span>WHO Verified</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/symptom-search" className="hover:text-primary-400 transition-colors">Symptom Search</a></li>
              <li><a href="/articles" className="hover:text-primary-400 transition-colors">Health Articles</a></li>
              <li><a href="/first-aid" className="hover:text-primary-400 transition-colors">First Aid Guide</a></li>
              <li><a href="/chatbot" className="hover:text-primary-400 transition-colors">AI Health Assistant</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li>
                <a href="tel:+1-800-MEDICONNECT" className="flex items-center space-x-2 hover:text-primary-400 transition-colors">
                  <Phone className="h-4 w-4" />
                  <span>Emergency: 911</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 MediConnect. All rights reserved. This platform provides health information for educational purposes only and does not replace professional medical advice.
          </p>
          <div className="mt-4 md:mt-0">
            <p className="text-xs text-gray-500">
              ⚠️ For medical emergencies, call your local emergency services immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}