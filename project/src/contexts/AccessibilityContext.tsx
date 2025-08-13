import React, { createContext, useContext, useState } from 'react';

interface AccessibilityContextType {
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large';
  voiceEnabled: boolean;
  screenReaderMode: boolean;
  toggleHighContrast: () => void;
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  toggleVoiceEnabled: () => void;
  toggleScreenReaderMode: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [screenReaderMode, setScreenReaderMode] = useState(false);

  const toggleHighContrast = () => {
    setHighContrast(prev => {
      const newValue = !prev;
      document.documentElement.classList.toggle('high-contrast', newValue);
      return newValue;
    });
  };

  const handleSetFontSize = (size: 'small' | 'medium' | 'large') => {
    document.documentElement.classList.remove('text-sm', 'text-base', 'text-lg');
    document.documentElement.classList.add(
      size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : 'text-base'
    );
    setFontSize(size);
  };

  const toggleVoiceEnabled = () => setVoiceEnabled(prev => !prev);
  const toggleScreenReaderMode = () => setScreenReaderMode(prev => !prev);

  const value = {
    highContrast,
    fontSize,
    voiceEnabled,
    screenReaderMode,
    toggleHighContrast,
    setFontSize: handleSetFontSize,
    toggleVoiceEnabled,
    toggleScreenReaderMode,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}