import React, { useState } from 'react';
import { Search, Mic, Loader2, AlertTriangle, Info } from 'lucide-react';
import { analyzeSymptoms, SymptomAnalysis } from '../lib/ai';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader } from '../components/ui/Card';

export default function SymptomSearchPage() {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null);
  const [isListening, setIsListening] = useState(false);
  const { t } = useLanguage();
  const { voiceEnabled } = useAccessibility();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeSymptoms(query);
      setAnalysis(result);
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleVoiceInput = () => {
    if (!voiceEnabled || !('webkitSpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-error-600 dark:text-error-400 bg-error-50 dark:bg-error-900';
      case 'medium': return 'text-warning-600 dark:text-warning-400 bg-warning-50 dark:bg-warning-900';
      default: return 'text-success-600 dark:text-success-400 bg-success-50 dark:bg-success-900';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          AI-Powered Symptom Analysis
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Describe your symptoms in natural language and get AI-powered insights with personalized health recommendations.
        </p>
      </div>

      {/* Search Form */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 resize-none"
                disabled={isAnalyzing}
              />
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className="absolute bottom-3 right-3 p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  disabled={isListening || isAnalyzing}
                  aria-label={t('search.voice-input')}
                >
                  <Mic className={`h-5 w-5 ${isListening ? 'animate-pulse text-primary-600' : ''}`} />
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                disabled={!query.trim() || isAnalyzing}
                loading={isAnalyzing}
                icon={isAnalyzing ? Loader2 : Search}
                className="flex-1"
              >
                {isAnalyzing ? t('search.analyzing') : 'Analyze Symptoms'}
              </Button>
              {isListening && (
                <div className="flex items-center justify-center text-primary-600 dark:text-primary-400 text-sm">
                  <Mic className="h-4 w-4 mr-2 animate-pulse" />
                  Listening...
                </div>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Emergency Warning */}
          {analysis.emergencyWarning && (
            <Card className="border-error-300 dark:border-error-700 bg-error-50 dark:bg-error-900/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-6 w-6 text-error-600 dark:text-error-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-error-800 dark:text-error-200 mb-2">
                      Emergency Warning
                    </h3>
                    <p className="text-error-700 dark:text-error-300">
                      {analysis.emergencyWarning}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* General Advice */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Info className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  General Assessment
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {analysis.generalAdvice}
              </p>
            </CardContent>
          </Card>

          {/* Potential Conditions */}
          {analysis.conditions.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Potential Conditions ({analysis.conditions.length} found)
              </h2>
              <div className="grid gap-6">
                {analysis.conditions.map((condition, index) => (
                  <Card key={index} className="border-l-4 border-l-primary-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {condition.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(condition.severity)}`}>
                            {condition.severity.toUpperCase()} PRIORITY
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {condition.probability}% match
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {condition.description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                            Common Symptoms
                          </h4>
                          <ul className="space-y-2">
                            {condition.symptoms.map((symptom, idx) => (
                              <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-primary-400 rounded-full mr-3 flex-shrink-0"></div>
                                {symptom}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                            Common Causes
                          </h4>
                          <ul className="space-y-2">
                            {condition.causes.map((cause, idx) => (
                              <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-secondary-400 rounded-full mr-3 flex-shrink-0"></div>
                                {cause}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                          Recommendations
                        </h4>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                          <ul className="space-y-2">
                            {condition.recommendations.map((rec, idx) => (
                              <li key={idx} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                                <div className="w-2 h-2 bg-success-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <Card className="border-warning-300 dark:border-warning-700 bg-warning-50 dark:bg-warning-900/20">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-warning-600 dark:text-warning-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-warning-800 dark:text-warning-200 mb-2">
                    Medical Disclaimer
                  </h3>
                  <p className="text-warning-700 dark:text-warning-300 text-sm">
                    This AI analysis is for informational purposes only and should not replace professional medical advice. 
                    Always consult with qualified healthcare professionals for proper diagnosis and treatment. 
                    If you're experiencing severe symptoms or a medical emergency, seek immediate medical attention.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}