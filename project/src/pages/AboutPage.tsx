import React from 'react';
import { 
  Heart, 
  Shield, 
  Users, 
  Globe, 
  Award, 
  CheckCircle,
  Target,
  Eye,
  Lightbulb
} from 'lucide-react';
import Card, { CardContent, CardHeader } from '../components/ui/Card';

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: "Medical Grade Security",
      description: "HIPAA compliant platform with end-to-end encryption to protect your health data."
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Available in 8+ languages to serve diverse communities worldwide."
    },
    {
      icon: CheckCircle,
      title: "WHO & NIH Verified",
      description: "All content is sourced from trusted medical organizations and verified by experts."
    },
    {
      icon: Users,
      title: "Accessibility First",
      description: "Built with voice input, screen reader support, and high contrast modes."
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Accuracy",
      description: "We prioritize medical accuracy through verified sources and expert review."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "Clear information about our sources, limitations, and recommendations."
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "Empathetic design that understands the anxiety around health concerns."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Leveraging AI technology to make health information more accessible."
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Medical Officer",
      bio: "Board-certified physician with 15+ years in emergency medicine and public health.",
      image: "https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Alex Rodriguez",
      role: "Head of Product",
      bio: "Former healthcare tech executive focused on patient-centered design.",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Dr. Priya Patel",
      role: "AI Ethics Director",
      bio: "PhD in Medical Informatics, ensuring AI safety and bias prevention.",
      image: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full">
            <Heart className="h-16 w-16 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          About MediConnect
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          We're on a mission to democratize access to reliable health information through AI technology, 
          helping people make informed decisions about their health and well-being.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <Target className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              To bridge the gap between medical expertise and public understanding by providing 
              AI-powered, accessible, and multilingual health information that empowers individuals 
              to make informed healthcare decisions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-secondary-100 dark:bg-secondary-900 rounded-lg">
                <Eye className="h-8 w-8 text-secondary-600 dark:text-secondary-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h2>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              A world where everyone has immediate access to reliable, culturally sensitive health 
              information regardless of their location, language, or economic status, reducing 
              health disparities globally.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Key Features */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose MediConnect
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Built with cutting-edge technology and medical expertise to provide the most reliable 
            and accessible health information platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center h-full">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent-100 dark:bg-accent-900 rounded-full">
                    <feature.icon className="h-8 w-8 text-accent-600 dark:text-accent-400" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Our Core Values
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            These principles guide everything we do, from product development to user interactions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="h-full">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-success-100 dark:bg-success-900 rounded-lg">
                    <value.icon className="h-6 w-6 text-success-600 dark:text-success-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Leadership Team */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Leadership Team
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our diverse team combines medical expertise, technology innovation, and patient advocacy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <div className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 mb-16 text-white">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
          <p className="text-primary-100">
            Making a difference in global health information accessibility
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">10,000+</div>
            <div className="text-primary-100">Users Helped</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">1,200+</div>
            <div className="text-primary-100">Verified Articles</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">8</div>
            <div className="text-primary-100">Languages</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">99.5%</div>
            <div className="text-primary-100">Accuracy Rate</div>
          </div>
        </div>
      </div>

      {/* Partnerships */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Trusted Partners
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-3">
              <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">WHO</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-3">
              <Award className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">NIH</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mb-3">
              <Heart className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">AHA</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-3">
              <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">CDC</span>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <Card className="text-center bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 border-primary-200 dark:border-primary-800">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Have Questions or Feedback?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have suggestions for improvement, 
            questions about our platform, or partnership inquiries, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@mediconnect.health"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Partnership Opportunities
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}