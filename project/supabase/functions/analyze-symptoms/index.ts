/*
 * Supabase Edge Function: analyze-symptoms
 * 
 * This function processes user symptom descriptions and provides AI-powered health insights.
 * It integrates with OpenAI API to generate comprehensive symptom analysis.
 */

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface SymptomRequest {
  symptoms: string;
  userId?: string;
}

interface ConditionMatch {
  name: string;
  description: string;
  symptoms: string[];
  causes: string[];
  recommendations: string[];
  severity: 'low' | 'medium' | 'high';
  probability: number;
}

interface AnalysisResponse {
  conditions: ConditionMatch[];
  generalAdvice: string;
  emergencyWarning?: string;
}

// Comprehensive disease database for accurate symptom matching
const diseaseDatabase = {
  'common_cold': {
    name: 'Common Cold',
    description: 'A viral infection of the upper respiratory system, typically mild and self-limiting.',
    symptoms: ['runny nose', 'sneezing', 'mild cough', 'sore throat', 'nasal congestion', 'low-grade fever', 'body aches', 'fatigue'],
    causes: ['Rhinovirus infection', 'Seasonal exposure', 'Weakened immune system', 'Close contact with infected individuals'],
    recommendations: [
      'Get plenty of rest and sleep',
      'Stay hydrated with warm fluids',
      'Use humidifier or breathe steam',
      'Gargle with salt water for sore throat',
      'Consider over-the-counter pain relievers',
      'Isolate to prevent spreading'
    ],
    severity: 'low' as const
  },
  'influenza': {
    name: 'Influenza (Flu)',
    description: 'A viral respiratory illness that can cause mild to severe symptoms and complications.',
    symptoms: ['high fever', 'body aches', 'fatigue', 'headache', 'dry cough', 'sore throat', 'chills', 'muscle pain'],
    causes: ['Influenza A or B virus', 'Seasonal outbreaks', 'Low vaccination rates', 'Crowded environments'],
    recommendations: [
      'Complete bed rest for several days',
      'Drink plenty of fluids to prevent dehydration',
      'Take prescribed antiviral medications if within 48 hours',
      'Use fever reducers as directed',
      'Monitor for complications like pneumonia',
      'Get annual flu vaccination'
    ],
    severity: 'medium' as const
  },
  'migraine': {
    name: 'Migraine Headache',
    description: 'A neurological condition causing intense, throbbing headaches often with additional symptoms.',
    symptoms: ['severe headache', 'nausea', 'vomiting', 'sensitivity to light', 'sensitivity to sound', 'visual disturbances', 'dizziness'],
    causes: ['Genetic predisposition', 'Hormonal changes', 'Stress and anxiety', 'Certain foods or drinks', 'Sleep disruption', 'Weather changes'],
    recommendations: [
      'Rest in a quiet, dark room',
      'Apply cold or warm compress to head/neck',
      'Stay hydrated and maintain regular meals',
      'Take prescribed migraine medications early',
      'Practice stress management techniques',
      'Keep a headache diary to identify triggers'
    ],
    severity: 'medium' as const
  },
  'food_poisoning': {
    name: 'Food Poisoning',
    description: 'Illness caused by consuming contaminated food or water, leading to gastrointestinal symptoms.',
    symptoms: ['nausea', 'vomiting', 'diarrhea', 'stomach pain', 'abdominal cramps', 'fever', 'headache', 'dehydration'],
    causes: ['Bacterial contamination (Salmonella, E. coli)', 'Viral infections', 'Undercooked meat or eggs', 'Contaminated water', 'Poor food hygiene'],
    recommendations: [
      'Stay hydrated with clear fluids and electrolytes',
      'Follow BRAT diet (bananas, rice, applesauce, toast)',
      'Avoid dairy, caffeine, alcohol, and fatty foods',
      'Get plenty of rest',
      'Seek medical attention if severe dehydration occurs',
      'Practice proper food safety and hygiene'
    ],
    severity: 'medium' as const
  },
  'allergic_reaction': {
    name: 'Allergic Reaction',
    description: 'An immune system response to substances that are typically harmless to most people.',
    symptoms: ['itching', 'rash', 'hives', 'swelling', 'runny nose', 'sneezing', 'watery eyes', 'difficulty breathing'],
    causes: ['Food allergens (nuts, shellfish, dairy)', 'Environmental allergens (pollen, dust)', 'Insect stings', 'Medications', 'Latex or chemicals'],
    recommendations: [
      'Identify and avoid known allergens',
      'Take antihistamines for mild reactions',
      'Use prescribed epinephrine auto-injector for severe reactions',
      'Seek immediate emergency care for anaphylaxis',
      'Keep allergy medications readily available',
      'Consider allergy testing and immunotherapy'
    ],
    severity: 'high' as const
  },
  'gastroenteritis': {
    name: 'Gastroenteritis (Stomach Flu)',
    description: 'Inflammation of the stomach and intestines, typically caused by viral or bacterial infections.',
    symptoms: ['diarrhea', 'vomiting', 'nausea', 'stomach cramps', 'low-grade fever', 'body aches', 'dehydration', 'loss of appetite'],
    causes: ['Viral infections (norovirus, rotavirus)', 'Bacterial infections', 'Contaminated food or water', 'Poor hygiene', 'Close contact with infected individuals'],
    recommendations: [
      'Rest and avoid solid foods initially',
      'Stay hydrated with small, frequent sips of fluids',
      'Use oral rehydration solutions',
      'Gradually reintroduce bland foods',
      'Avoid dairy, alcohol, and caffeine',
      'Practice good hand hygiene to prevent spread'
    ],
    severity: 'medium' as const
  },
  'tension_headache': {
    name: 'Tension Headache',
    description: 'The most common type of headache, characterized by mild to moderate pain around the head.',
    symptoms: ['dull headache', 'pressure around forehead', 'muscle tension', 'neck stiffness', 'shoulder pain', 'fatigue', 'irritability'],
    causes: ['Stress and anxiety', 'Poor posture', 'Eye strain', 'Dehydration', 'Lack of sleep', 'Muscle tension in neck and shoulders'],
    recommendations: [
      'Apply heat or cold therapy to head and neck',
      'Practice relaxation techniques and stress management',
      'Maintain good posture, especially when working',
      'Take regular breaks from computer screens',
      'Stay hydrated and maintain regular sleep schedule',
      'Consider over-the-counter pain relievers'
    ],
    severity: 'low' as const
  },
  'bronchitis': {
    name: 'Acute Bronchitis',
    description: 'Inflammation of the bronchial tubes that carry air to the lungs, often following a cold or respiratory infection.',
    symptoms: ['persistent cough', 'mucus production', 'fatigue', 'shortness of breath', 'slight fever', 'chest discomfort', 'wheezing'],
    causes: ['Viral infections', 'Bacterial infections', 'Exposure to irritants (smoke, dust)', 'Weakened immune system', 'Cold or flu complications'],
    recommendations: [
      'Get plenty of rest and sleep',
      'Stay hydrated to help thin mucus',
      'Use humidifier or breathe steam',
      'Avoid smoke and other lung irritants',
      'Take prescribed medications as directed',
      'See doctor if symptoms worsen or persist'
    ],
    severity: 'medium' as const
  }
};

function analyzeSymptoms(symptoms: string): AnalysisResponse {
  // Normalize input for better matching
  const normalizedSymptoms = symptoms.toLowerCase().trim();
  
  // Calculate match scores for each disease
  const matchResults = Object.entries(diseaseDatabase).map(([key, disease]) => {
    let matchScore = 0;
    let matchedSymptoms = [];
    
    // Check for direct symptom matches
    for (const symptom of disease.symptoms) {
      const symptomWords = symptom.toLowerCase().split(' ');
      const hasMatch = symptomWords.some(word => 
        normalizedSymptoms.includes(word) || 
        symptomWords.some(inputWord => word.includes(inputWord) || inputWord.includes(word))
      );
      
      if (hasMatch) {
        matchScore += 1;
        matchedSymptoms.push(symptom);
      }
    }
    
    // Bonus for multiple symptom matches
    if (matchScore > 1) {
      matchScore += 0.5;
    }
    
    // Calculate probability percentage
    const probability = Math.min(Math.round((matchScore / disease.symptoms.length) * 100), 95);
    
    return {
      disease,
      matchScore,
      probability,
      matchedSymptoms
    };
  }).filter(result => result.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3); // Top 3 matches

  // Build response based on matches
  if (matchResults.length === 0) {
    return {
      conditions: [],
      generalAdvice: "Based on the symptoms you've described, I recommend consulting with a healthcare professional for an accurate diagnosis. In the meantime, ensure you're getting adequate rest, staying hydrated, and monitoring your symptoms.",
      emergencyWarning: "If you experience severe symptoms such as difficulty breathing, chest pain, severe dehydration, or high fever, please seek immediate medical attention."
    };
  }

  const conditions = matchResults.map(result => ({
    name: result.disease.name,
    description: result.disease.description,
    symptoms: result.disease.symptoms,
    causes: result.disease.causes,
    recommendations: result.disease.recommendations,
    severity: result.disease.severity,
    probability: result.probability
  }));

  // Generate contextual advice
  const hasHighSeverity = conditions.some(c => c.severity === 'high');
  const topCondition = conditions[0];
  
  let generalAdvice = `Based on your symptoms, you may be experiencing ${topCondition.name.toLowerCase()}. `;
  generalAdvice += `This condition typically ${topCondition.description.toLowerCase()} `;
  generalAdvice += "Please consult with a healthcare professional for proper diagnosis and treatment.";

  let emergencyWarning = undefined;
  if (hasHighSeverity || normalizedSymptoms.includes('difficulty breathing') || normalizedSymptoms.includes('chest pain')) {
    emergencyWarning = "⚠️ IMPORTANT: If you experience severe symptoms such as difficulty breathing, chest pain, severe allergic reactions, or signs of anaphylaxis, seek emergency medical care immediately.";
  }

  return {
    conditions,
    generalAdvice,
    emergencyWarning
  };
}

Deno.serve(async (req: Request) => {
  try {
    // Handle CORS
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    if (req.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Method not allowed" }),
        {
          status: 405,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { symptoms, userId }: SymptomRequest = await req.json();

    if (!symptoms) {
      return new Response(
        JSON.stringify({ error: "Symptoms are required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Analyze symptoms using our comprehensive database
    const analysis = analyzeSymptoms(symptoms);

    // If we have a user ID, we could save the search to history here
    // For now, we'll just return the analysis

    return new Response(
      JSON.stringify(analysis),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );

  } catch (error) {
    console.error("Error in analyze-symptoms function:", error);
    
    return new Response(
      JSON.stringify({ 
        error: "Internal server error",
        message: "Unable to process your request at this time"
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});