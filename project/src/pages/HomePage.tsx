import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  FileText, 
  Shield, 
  MessageCircle, 
  Users, 
  Award,
  CheckCircle,
  Globe,
  Heart,
  Mic
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader } from '../components/ui/Card';

export default function HomePage() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Search,
      title: t('features.symptom-search'),
      description: 'Describe your symptoms in natural language and get AI-powered insights with personalized recommendations.',
      link: '/symptom-search',
      color: 'primary'
    },
    {
      icon: FileText,
      title: t('features.verified-articles'),
      description: 'Access curated health articles from WHO, NIH, and other trusted medical sources.',
      link: '/articles',
      color: 'secondary'
    },
    {
      icon: Shield,
      title: t('features.first-aid'),
      description: 'Step-by-step emergency guides for common medical situations and first aid procedures.',
      link: '/first-aid',
      color: 'accent'
    },
    {
      icon: MessageCircle,
      title: t('features.chatbot'),
      description: 'Get instant answers to your health questions with our AI-powered health assistant.',
      link: '/chatbot',
      color: 'success'
    }
  ];

  const stats = [
    { icon: Users, label: 'Users Helped', value: '10,000+' },
    { icon: FileText, label: 'Verified Articles', value: '1,200+' },
    { icon: Globe, label: 'Languages Supported', value: '8' },
    { icon: Award, label: 'Medical Accuracy', value: '99.5%' }
  ];

  const trustIndicators = [
    { icon: CheckCircle, text: 'WHO Verified Content' },
    { icon: Shield, text: 'HIPAA Compliant' },
    { icon: Globe, text: 'Multilingual Support' },
    { icon: Mic, text: 'Voice Accessibility' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-full">
                <Heart className="h-16 w-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              {t('hero.title')}
            </h1>
            <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto text-blue-100 animate-fade-in">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button 
                as={Link} 
                to="/symptom-search" 
                size="lg" 
                className="bg-white text-primary-600 hover:bg-gray-100 focus:ring-white"
              >
                {t('hero.cta')}
              </Button>
              <Button 
                as={Link} 
                to="/about" 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white/10 focus:ring-white"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-3">
                  <indicator.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {indicator.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Comprehensive Health Information at Your Fingertips
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From AI-powered symptom analysis to verified medical articles, we provide the tools you need for informed health decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="h-full">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 bg-${feature.color}-100 dark:bg-${feature.color}-900 rounded-lg`}>
                      <feature.icon className={`h-8 w-8 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {feature.description}
                  </p>
                  <Link
                    to={feature.link}
                    className={`inline-flex items-center text-${feature.color}-600 dark:text-${feature.color}-400 font-medium hover:text-${feature.color}-700 dark:hover:text-${feature.color}-300 transition-colors`}
                  >
                    Get Started
                    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Trusted by Thousands Worldwide
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Join the growing community of users who trust MediConnect for their health information needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
                    <stat.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start your journey to better health with AI-powered insights and verified medical information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              as={Link} 
              to="/symptom-search" 
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100 focus:ring-white"
            >
              Start Symptom Search
            </Button>
            <Button 
              as={Link} 
              to="/register" 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10 focus:ring-white"
            >
              Create Free Account
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}