import React, { useState } from 'react';
import { Search, AlertTriangle, Clock, Users, Phone, ChevronDown, ChevronUp } from 'lucide-react';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';

const firstAidGuides = [
  {
    id: 1,
    title: "Choking",
    category: "Respiratory Emergency",
    severity: "high",
    timeToAct: "Immediate",
    description: "Steps to help someone who is choking on food or objects",
    steps: [
      "Assess the situation - Can the person speak, cough, or breathe?",
      "If conscious: Encourage coughing to dislodge the object",
      "If unable to cough: Stand behind the person, wrap arms around waist",
      "Make a fist with one hand, place thumb side against stomach, just above navel",
      "Grasp fist with other hand and perform quick upward thrusts",
      "Continue until object is expelled or person becomes unconscious",
      "If unconscious: Call 911, begin CPR, check mouth for visible objects"
    ],
    warnings: [
      "Do not perform back blows on adults (use only on infants)",
      "Do not attempt to remove objects with fingers unless visible",
      "Call 911 immediately if person becomes unconscious"
    ],
    whenToSeekHelp: "Call 911 immediately if the person cannot breathe, speak, or cough forcefully"
  },
  {
    id: 2,
    title: "Severe Bleeding",
    category: "Trauma",
    severity: "high",
    timeToAct: "Immediate",
    description: "Control bleeding from serious wounds and cuts",
    steps: [
      "Ensure scene safety - wear gloves if available",
      "Apply direct pressure to the wound with clean cloth or gauze",
      "If blood soaks through, add more layers - do not remove original cloth",
      "Elevate the injured area above heart level if possible",
      "Apply pressure to pressure points if bleeding doesn't stop",
      "Apply a tourniquet only if trained and bleeding is life-threatening",
      "Cover the person to prevent shock and monitor breathing"
    ],
    warnings: [
      "Do not remove embedded objects - stabilize around them",
      "Do not use a tourniquet unless you're trained to do so",
      "Do not give anything to eat or drink"
    ],
    whenToSeekHelp: "Call 911 for any severe bleeding that doesn't stop with direct pressure"
  },
  {
    id: 3,
    title: "Heart Attack",
    category: "Cardiac Emergency",
    severity: "high",
    timeToAct: "Immediate",
    description: "Recognize and respond to signs of heart attack",
    steps: [
      "Call 911 immediately - time is critical",
      "Help the person sit in a comfortable position, knees bent",
      "Loosen tight clothing around neck and chest",
      "If prescribed, help them take nitroglycerin as directed",
      "If they take aspirin regularly, help them chew one aspirin",
      "Stay calm and reassure the person",
      "Be prepared to perform CPR if they become unconscious"
    ],
    warnings: [
      "Do not give aspirin if allergic or if they have bleeding disorders",
      "Do not leave the person alone unless to call for help",
      "Do not drive them to hospital - wait for ambulance"
    ],
    whenToSeekHelp: "Call 911 immediately for any suspected heart attack"
  },
  {
    id: 4,
    title: "Stroke",
    category: "Neurological Emergency",
    severity: "high",
    timeToAct: "Immediate",
    description: "Recognize stroke symptoms and provide immediate care",
    steps: [
      "Use FAST test: Face drooping, Arm weakness, Speech difficulty, Time to call 911",
      "Call 911 immediately",
      "Note the time symptoms first appeared",
      "Keep the person comfortable and calm",
      "Do not give food, water, or medications",
      "If unconscious, place in recovery position",
      "Monitor breathing and be prepared for CPR"
    ],
    warnings: [
      "Do not give aspirin during a stroke",
      "Do not give anything by mouth",
      "Time is critical - every minute counts"
    ],
    whenToSeekHelp: "Call 911 immediately if you suspect a stroke"
  },
  {
    id: 5,
    title: "Burns",
    category: "Injury",
    severity: "medium",
    timeToAct: "Within minutes",
    description: "Treat thermal, chemical, and electrical burns",
    steps: [
      "Remove the person from heat source if safe to do so",
      "Cool the burn with cool (not cold) running water for 10-20 minutes",
      "Remove loose clothing from burned area (not if stuck to skin)",
      "Cover with sterile, non-stick bandage or clean cloth",
      "Do not break blisters or apply ice",
      "For chemical burns: flush with water for at least 20 minutes",
      "Monitor for signs of shock"
    ],
    warnings: [
      "Do not use ice, butter, or home remedies on burns",
      "Do not remove clothing stuck to burned skin",
      "Do not break blisters"
    ],
    whenToSeekHelp: "Seek medical attention for burns larger than palm size, on face, hands, feet, or genitals"
  },
  {
    id: 6,
    title: "Allergic Reaction",
    category: "Allergic Emergency",
    severity: "high",
    timeToAct: "Within minutes",
    description: "Manage severe allergic reactions and anaphylaxis",
    steps: [
      "Call 911 if symptoms are severe (difficulty breathing, swelling)",
      "Help the person use their epinephrine auto-injector if available",
      "Inject into outer thigh, hold for 10 seconds",
      "Remove allergen if known and possible",
      "Have person lie down with legs elevated (if no breathing difficulty)",
      "Keep person calm and monitor breathing",
      "Be prepared for second dose of epinephrine in 10-15 minutes"
    ],
    warnings: [
      "Even if symptoms improve, seek medical attention",
      "Do not assume one dose of epinephrine is enough",
      "Do not give oral medications during severe reactions"
    ],
    whenToSeekHelp: "Call 911 immediately for severe allergic reactions"
  }
];

const categories = ["All", "Respiratory Emergency", "Trauma", "Cardiac Emergency", "Neurological Emergency", "Injury", "Allergic Emergency"];

export default function FirstAidPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedGuide, setExpandedGuide] = useState<number | null>(null);

  const filteredGuides = firstAidGuides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || guide.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-error-100 dark:bg-error-900 text-error-800 dark:text-error-200 border-error-200 dark:border-error-800';
      case 'medium': return 'bg-warning-100 dark:bg-warning-900 text-warning-800 dark:text-warning-200 border-warning-200 dark:border-warning-800';
      default: return 'bg-success-100 dark:bg-success-900 text-success-800 dark:text-success-200 border-success-200 dark:border-success-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    if (severity === 'high') return <AlertTriangle className="h-5 w-5" />;
    return <Clock className="h-5 w-5" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Emergency First Aid Guide
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Step-by-step emergency procedures for common medical situations. Learn life-saving skills for critical moments.
        </p>
      </div>

      {/* Emergency Notice */}
      <Card className="mb-8 border-error-300 dark:border-error-700 bg-error-50 dark:bg-error-900/20">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <Phone className="h-6 w-6 text-error-600 dark:text-error-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-error-800 dark:text-error-200 mb-2">
                Emergency Numbers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-error-700 dark:text-error-300">
                <div>
                  <strong>Emergency Services:</strong> 911
                </div>
                <div>
                  <strong>Poison Control:</strong> 1-800-222-1222
                </div>
                <div>
                  <strong>Crisis Text Line:</strong> Text HOME to 741741
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search emergency procedures..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>
            </div>
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* First Aid Guides */}
      <div className="grid gap-6">
        {filteredGuides.map((guide) => (
          <Card key={guide.id} className="border-l-4 border-l-primary-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg border ${getSeverityColor(guide.severity)}`}>
                    {getSeverityIcon(guide.severity)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {guide.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {guide.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right text-sm">
                    <div className="text-gray-900 dark:text-white font-medium">
                      {guide.timeToAct}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400">
                      {guide.category}
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedGuide(expandedGuide === guide.id ? null : guide.id)}
                    className="p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {expandedGuide === guide.id ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            </CardHeader>

            {expandedGuide === guide.id && (
              <CardContent className="pt-0">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Steps */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Step-by-Step Instructions
                    </h4>
                    <ol className="space-y-3">
                      {guide.steps.map((step, index) => (
                        <li key={index} className="flex items-start">
                          <span className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium mr-3 flex-shrink-0">
                            {index + 1}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Warnings and When to Seek Help */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-error-800 dark:text-error-200 mb-4">
                        ⚠️ Important Warnings
                      </h4>
                      <ul className="space-y-2">
                        {guide.warnings.map((warning, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <div className="w-2 h-2 bg-error-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                            <span className="text-error-700 dark:text-error-300">{warning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-warning-800 dark:text-warning-200 mb-2">
                        When to Seek Professional Help
                      </h4>
                      <p className="text-warning-700 dark:text-warning-300 text-sm">
                        {guide.whenToSeekHelp}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No guides found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search terms or category filter.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Disclaimer */}
      <Card className="mt-8 border-warning-300 dark:border-warning-700 bg-warning-50 dark:bg-warning-900/20">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-warning-600 dark:text-warning-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-warning-800 dark:text-warning-200 mb-2">
                Important Disclaimer
              </h3>
              <p className="text-warning-700 dark:text-warning-300 text-sm">
                This information is for educational purposes only and does not replace formal first aid training. 
                In emergencies, always call 911 first. Consider taking a certified first aid and CPR course 
                from organizations like the American Red Cross or American Heart Association.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}