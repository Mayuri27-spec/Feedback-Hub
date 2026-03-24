export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te';

export const languages: { code: Language; label: string; nativeName: string }[] = [
  { code: 'en', label: 'English', nativeName: 'English' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు' },
];

export const translations = {
  en: {
    title: "Customer Feedback",
    subtitle: "We value your experience! Please let us know how we did today.",
    nameLabel: "Your Name (Optional)",
    namePlaceholder: "e.g. John Doe",
    ratingLabel: "Rate your overall experience",
    behaviorLabel: "Employee Behavior",
    behaviorOptions: {
      Excellent: "Excellent",
      Good: "Good",
      Average: "Average",
      Poor: "Poor"
    },
    feedbackLabel: "Any other feedback?",
    feedbackPlaceholder: "Tell us what you loved or how we can improve...",
    submitBtn: "Submit Feedback",
    submitting: "Submitting...",
    successTitle: "Thank You! 🎉",
    successMessage: "Your feedback has been successfully submitted. We appreciate your time!",
    submitAnother: "Submit another response"
  },
  hi: {
    title: "ग्राहक प्रतिक्रिया",
    subtitle: "हम आपके अनुभव को महत्व देते हैं! कृपया हमें बताएं कि हमने आज कैसा काम किया।",
    nameLabel: "आपका नाम (वैकल्पिक)",
    namePlaceholder: "उदा. रमेश कुमार",
    ratingLabel: "अपने समग्र अनुभव को रेट करें",
    behaviorLabel: "कर्मचारी व्यवहार",
    behaviorOptions: {
      Excellent: "उत्कृष्ट",
      Good: "अच्छा",
      Average: "औसत",
      Poor: "खराब"
    },
    feedbackLabel: "कोई अन्य प्रतिक्रिया?",
    feedbackPlaceholder: "हमें बताएं कि आपको क्या पसंद आया या हम कैसे सुधार कर सकते हैं...",
    submitBtn: "प्रतिक्रिया सबमिट करें",
    submitting: "सबमिट हो रहा है...",
    successTitle: "धन्यवाद! 🎉",
    successMessage: "आपकी प्रतिक्रिया सफलतापूर्वक सबमिट कर दी गई है। आपके समय के लिए धन्यवाद!",
    submitAnother: "एक और प्रतिक्रिया सबमिट करें"
  },
  mr: {
    title: "ग्राहक अभिप्राय",
    subtitle: "आम्ही तुमच्या अनुभवाला महत्त्व देतो! कृपया आम्हाला सांगा की आम्ही आज कसे काम केले.",
    nameLabel: "तुमचे नाव (पर्यायी)",
    namePlaceholder: "उदा. रमेश कुमार",
    ratingLabel: "तुमच्या एकूण अनुभवाला रेट करा",
    behaviorLabel: "कर्मचारी वर्तन",
    behaviorOptions: {
      Excellent: "उत्कृष्ट",
      Good: "चांगले",
      Average: "सरासरी",
      Poor: "वाईट"
    },
    feedbackLabel: "इतर कोणताही अभिप्राय?",
    feedbackPlaceholder: "आम्हाला सांगा की तुम्हाला काय आवडले किंवा आम्ही कशी सुधारणा करू शकतो...",
    submitBtn: "अभिप्राय सबमिट करा",
    submitting: "सबमिट करत आहे...",
    successTitle: "धन्यवाद! 🎉",
    successMessage: "तुमचा अभिप्राय यशस्वीरित्या सबमिट केला गेला आहे. तुमच्या वेळेबद्दल धन्यवाद!",
    submitAnother: "आणखी एक अभिप्राय सबमिट करा"
  },
  ta: {
    title: "வாடிக்கையாளர் கருத்து",
    subtitle: "உங்கள் அனுபவத்தை நாங்கள் மதிக்கிறோம்! இன்று நாங்கள் எவ்வாறு செயல்பட்டோம் என்பதைத் தெரிவிக்கவும்.",
    nameLabel: "உங்கள் பெயர் (விரும்பினால்)",
    namePlaceholder: "எ.கா. ரமேஷ் குமார்",
    ratingLabel: "உங்கள் ஒட்டுமொத்த அனுபவத்தை மதிப்பிடுங்கள்",
    behaviorLabel: "ஊழியர் நடத்தை",
    behaviorOptions: {
      Excellent: "மிக நன்று",
      Good: "நன்று",
      Average: "சராசரி",
      Poor: "மோசம்"
    },
    feedbackLabel: "வேறு ஏதேனும் கருத்து?",
    feedbackPlaceholder: "உங்களுக்கு என்ன பிடித்திருந்தது அல்லது நாங்கள் எவ்வாறு மேம்படுத்தலாம் என்று சொல்லுங்கள்...",
    submitBtn: "கருத்தை சமர்ப்பிக்கவும்",
    submitting: "சமர்ப்பிக்கப்படுகிறது...",
    successTitle: "நன்றி! 🎉",
    successMessage: "உங்கள் கருத்து வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது. உங்கள் நேரத்திற்கு நன்றி!",
    submitAnother: "மற்றொரு கருத்தை சமர்ப்பிக்கவும்"
  },
  te: {
    title: "కస్టమర్ ఫీడ్‌బ్యాక్",
    subtitle: "మీ అనుభవానికి మేము విలువనిస్తాము! ఈ రోజు మేము ఎలా పని చేశామో దయచేసి మాకు తెలియజేయండి.",
    nameLabel: "మీ పేరు (ఐచ్ఛికం)",
    namePlaceholder: "ఉదా. రమేష్ కుమార్",
    ratingLabel: "మీ మొత్తం అనుభవాన్ని రేట్ చేయండి",
    behaviorLabel: "ఉద్యోగి ప్రవర్తన",
    behaviorOptions: {
      Excellent: "అద్భుతమైన",
      Good: "మంచిది",
      Average: "సగటు",
      Poor: "పేద"
    },
    feedbackLabel: "ఇంకేమైనా ఫీడ్‌బ్యాక్ ఉందా?",
    feedbackPlaceholder: "మీకు ఏమి నచ్చిందో లేదా మేము ఎలా మెరుగుపరుచుకోవాలో మాకు చెప్పండి...",
    submitBtn: "ఫీడ్‌బ్యాక్ సమర్పించండి",
    submitting: "సమర్పిస్తోంది...",
    successTitle: "ధన్యవాదాలు! 🎉",
    successMessage: "మీ ఫీడ్‌బ్యాక్ విజయవంతంగా సమర్పించబడింది. మీ సమయానికి ధన్యవాదాలు!",
    submitAnother: "మరొక ప్రతిస్పందనను సమర్పించండి"
  }
};
