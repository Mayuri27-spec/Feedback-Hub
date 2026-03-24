export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn' | 'gu' | 'kn' | 'ml' | 'pa' | 'ur';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeName: string;
}

export const languages: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mr', label: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', nativeName: 'বাংলা' },
  { code: 'gu', label: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', label: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو' },
];

export const translations: Record<Language, any> = {
  en: {
    title: "Customer Feedback",
    subtitle: "We value your experience! Please let us know how we did today.",
    nameLabel: "Full Name",
    namePlaceholder: "John Doe",
    emailLabel: "Email Address (Optional)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "Rate your overall experience",
    behaviorLabel: "Employee Behavior",
    behaviorOptions: {
      Excellent: "Excellent",
      Good: "Good",
      Average: "Average",
      Poor: "Poor"
    },
    feedbackLabel: "Write your feedback",
    feedbackPlaceholder: "Tell us what you liked or how we can improve...",
    submitBtn: "Submit Feedback",
    submitting: "Submitting...",
    successTitle: "Thank You!",
    successMessage: "Your response has been recorded.",
    submitAnotherBtn: "Submit Another Response",
    scanTitle: "Scan to Give Feedback"
  },
  hi: {
    title: "ग्राहक प्रतिक्रिया",
    subtitle: "हम आपके अनुभव को महत्व देते हैं! कृपया हमें बताएं कि हमने आज कैसा काम किया।",
    nameLabel: "पूरा नाम",
    namePlaceholder: "जॉन डो",
    emailLabel: "ईमेल पता (वैकल्पिक)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "अपने समग्र अनुभव का मूल्यांकन करें",
    behaviorLabel: "कर्मचारी व्यवहार",
    behaviorOptions: {
      Excellent: "बहुत अच्छा",
      Good: "अच्छा",
      Average: "औसत",
      Poor: "खराब"
    },
    feedbackLabel: "अपनी प्रतिक्रिया लिखें",
    feedbackPlaceholder: "हमें बताएं कि आपको क्या पसंद आया या हम कैसे सुधार कर सकते हैं...",
    submitBtn: "प्रतिक्रिया जमा करें",
    submitting: "जमा हो रहा है...",
    successTitle: "धन्यवाद!",
    successMessage: "आपकी प्रतिक्रिया दर्ज कर ली गई है।",
    submitAnotherBtn: "एक और प्रतिक्रिया जमा करें",
    scanTitle: "प्रतिक्रिया देने के लिए स्कैन करें"
  },
  mr: {
    title: "ग्राहक अभिप्राय",
    subtitle: "आम्ही तुमच्या अनुभवाला महत्त्व देतो! कृपया आम्ही आज कसे काम केले ते सांगा.",
    nameLabel: "पूर्ण नाव",
    namePlaceholder: "जॉन डो",
    emailLabel: "ईमेल पत्ता (पर्यायी)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "तुमच्या एकूण अनुभवाला रेट करा",
    behaviorLabel: "कर्मचाऱ्यांचे वर्तन",
    behaviorOptions: {
      Excellent: "उत्कृष्ट",
      Good: "चांगले",
      Average: "सरासरी",
      Poor: "खराब"
    },
    feedbackLabel: "तुमचा अभिप्राय लिहा",
    feedbackPlaceholder: "तुम्हाला काय आवडले किंवा आम्ही कशी सुधारणा करू शकतो ते आम्हाला सांगा...",
    submitBtn: "अभिप्राय सबमिट करा",
    submitting: "सबमिट करत आहे...",
    successTitle: "धन्यवाद!",
    successMessage: "तुमचा प्रतिसाद नोंदवला गेला आहे.",
    submitAnotherBtn: "आणखी एक प्रतिसाद सबमिट करा",
    scanTitle: "अभिप्राय देण्यासाठी स्कॅन करा"
  },
  ta: {
    title: "வாடிக்கையாளர் கருத்து",
    subtitle: "உங்கள் அனுபவத்தை நாங்கள் மதிக்கிறோம்! இன்று நாங்கள் எப்படிச் செயல்பட்டோம் என்பதைத் தெரிவிக்கவும்.",
    nameLabel: "முழு பெயர்",
    namePlaceholder: "ஜான் டோ",
    emailLabel: "மின்னஞ்சல் முகவரி (விருப்பத்திற்குரியது)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "உங்கள் ஒட்டுமொத்த அனுபவத்தை மதிப்பிடவும்",
    behaviorLabel: "பணியாளர் நடத்தை",
    behaviorOptions: {
      Excellent: "மிக நன்று",
      Good: "நன்று",
      Average: "சராசரி",
      Poor: "மோசம்"
    },
    feedbackLabel: "உங்கள் கருத்தை எழுதவும்",
    feedbackPlaceholder: "நீங்கள் விரும்புவதை அல்லது நாங்கள் எப்படி மேம்படுத்தலாம் என்று எங்களிடம் கூறுங்கள்...",
    submitBtn: "கருத்தை சமர்ப்பிக்கவும்",
    submitting: "சமர்ப்பிக்கிறது...",
    successTitle: "நன்றி!",
    successMessage: "உங்கள் பதில் பதிவு செய்யப்பட்டுள்ளது.",
    submitAnotherBtn: "மற்றொரு பதிலை சமர்ப்பிக்கவும்",
    scanTitle: "கருத்து தெரிவிக்க ஸ்கேன் செய்யவும்"
  },
  te: {
    title: "కస్టమర్ ఫీడ్‌బ్యాక్",
    subtitle: "మేము మీ అనుభవాన్ని గౌరవిస్తాము! దయచేసి ఈరోజు మేము ఎలా చేశామో మాకు తెలియజేయండి.",
    nameLabel: "పూర్తి పేరు",
    namePlaceholder: "జాన్ డో",
    emailLabel: "ఇమెయిల్ చిరునామా (ఐచ్ఛికం)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "మీ మొత్తం అనుభవాన్ని రేట్ చేయండి",
    behaviorLabel: "ఉద్యోగి ప్రవర్తన",
    behaviorOptions: {
      Excellent: "అద్భుతమైన",
      Good: "మంచిది",
      Average: "సగటు",
      Poor: "పేలవమైన"
    },
    feedbackLabel: "మీ ఫీడ్‌బ్యాక్ రాయండి",
    feedbackPlaceholder: "మీకు ఏమి నచ్చిందో లేదా మేము ఎలా మెరుగుపరచగలమో మాకు చెప్పండి...",
    submitBtn: "ఫీడ్‌బ్యాక్ సమర్పించండి",
    submitting: "సమర్పిస్తోంది...",
    successTitle: "ధన్యవాదాలు!",
    successMessage: "మీ ప్రతిస్పందన నమోదు చేయబడింది.",
    submitAnotherBtn: "మరొక ప్రతిస్పందనను సమర్పించండి",
    scanTitle: "ఫీడ్‌బ్యాక్ ఇవ్వడానికి స్కాన్ చేయండి"
  },
  bn: {
    title: "গ্রাহক প্রতিক্রিয়া",
    subtitle: "আমরা আপনার অভিজ্ঞতার মূল্য দিই! আজ আমরা কেমন করেছি দয়া করে আমাদের জানান।",
    nameLabel: "পুরো নাম",
    namePlaceholder: "জন ডো",
    emailLabel: "ইমেইল ঠিকানা (ঐচ্ছিক)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "আপনার সামগ্রিক অভিজ্ঞতা রেট করুন",
    behaviorLabel: "কর্মচারীর আচরণ",
    behaviorOptions: {
      Excellent: "চমৎকার",
      Good: "ভালো",
      Average: "গড়",
      Poor: "খারাপ"
    },
    feedbackLabel: "আপনার প্রতিক্রিয়া লিখুন",
    feedbackPlaceholder: "আপনি কী পছন্দ করেছেন বা আমরা কীভাবে উন্নতি করতে পারি তা আমাদের জানান...",
    submitBtn: "প্রতিক্রিয়া জমা দিন",
    submitting: "জমা দেওয়া হচ্ছে...",
    successTitle: "ধন্যবাদ!",
    successMessage: "আপনার প্রতিক্রিয়া রেকর্ড করা হয়েছে।",
    submitAnotherBtn: "আরেকটি প্রতিক্রিয়া জমা দিন",
    scanTitle: "প্রতিক্রিয়া জানাতে স্ক্যান করুন"
  },
  gu: {
    title: "ગ્રાહક પ્રતિસાદ",
    subtitle: "અમે તમારા અનુભવની કદર કરીએ છીએ! કૃપા કરીને અમને જણાવો કે અમે આજે કેવું કર્યું.",
    nameLabel: "પૂરું નામ",
    namePlaceholder: "જ્હોન ડો",
    emailLabel: "ઈમેલ સરનામું (વૈકલ્પિક)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "તમારા એકંદર અનુભવને રેટ કરો",
    behaviorLabel: "કર્મચારી વર્તન",
    behaviorOptions: {
      Excellent: "ઉત્તમ",
      Good: "સારું",
      Average: "સરેરાશ",
      Poor: "ખરાબ"
    },
    feedbackLabel: "તમારો પ્રતિસાદ લખો",
    feedbackPlaceholder: "અમને જણાવો કે તમને શું ગમ્યું અથવા અમે કેવી રીતે સુધારો કરી શકીએ...",
    submitBtn: "પ્રતિસાદ સબમિટ કરો",
    submitting: "સબમિટ થઈ રહ્યું છે...",
    successTitle: "આભાર!",
    successMessage: "તમારો પ્રતિસાદ નોંધવામાં આવ્યો છે.",
    submitAnotherBtn: "અન્ય પ્રતિસાદ સબમિટ કરો",
    scanTitle: "પ્રતિસાદ આપવા માટે સ્કેન કરો"
  },
  kn: {
    title: "గ్రాహక అభిప్రాయం",
    subtitle: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ನಾವು ಗೌರವಿಸುತ್ತೇವೆ! ದಯವಿಟ್ಟು ಇಂದು ನಾವು ಹೇಗೆ ಕೆಲಸ ಮಾಡಿದ್ದೇವೆ ಎಂಬುದನ್ನು ನಮಗೆ ತಿಳಿಸಿ.",
    nameLabel: "ಪೂರ್ಣ ಹೆಸರು",
    namePlaceholder: "ಜಾನ್ ಡೋ",
    emailLabel: "ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "ನಿಮ್ಮ ಒಟ್ಟಾರೆ ಅನುಭವವನ್ನು ರೇಟ್ ಮಾಡಿ",
    behaviorLabel: "ಉದ್ಯೋಗಿ ನಡವಳಿಕೆ",
    behaviorOptions: {
      Excellent: "ಅತ್ಯುತ್ತಮ",
      Good: "ಒಳ್ಳೆಯದು",
      Average: "ಸರಾಸರಿ",
      Poor: "ಕಳಪೆ"
    },
    feedbackLabel: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಬರೆಯಿರಿ",
    feedbackPlaceholder: "ನಿಮಗೆ ಏನು ಇಷ್ಟವಾಯಿತು ಅಥವಾ ನಾವು ಹೇಗೆ ಸುಧಾರಿಸಬಹುದು ಎಂದು ನಮಗೆ ತಿಳಿಸಿ...",
    submitBtn: "ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ",
    submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
    successTitle: "ಧನ್ಯವಾದಗಳು!",
    successMessage: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ.",
    submitAnotherBtn: "ಮತ್ತೊಂದು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",
    scanTitle: "ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಲು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"
  },
  ml: {
    title: "ഉപഭോക്തൃ ഫീഡ്‌ബാക്ക്",
    subtitle: "നിങ്ങളുടെ അനുഭവത്തിന് ഞങ്ങൾ വില നൽകുന്നു! ഇന്ന് ഞങ്ങൾ എങ്ങനെ പ്രവർത്തിച്ചുവെന്ന് ദയവായി ഞങ്ങളെ അറിയിക്കുക.",
    nameLabel: "മുഴുവൻ പേര്",
    namePlaceholder: "ജോൺ ഡോ",
    emailLabel: "ഇമെയിൽ വിലാസം (ഓപ്ഷണൽ)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "നിങ്ങളുടെ മൊത്തത്തിലുള്ള അനുഭവം റേറ്റ് ചെയ്യുക",
    behaviorLabel: "ജീവനക്കാരുടെ പെരുമാറ്റം",
    behaviorOptions: {
      Excellent: "മികച്ചത്",
      Good: "നല്ലത്",
      Average: "ശരാശരി",
      Poor: "മോശം"
    },
    feedbackLabel: "നിങ്ങളുടെ ഫീഡ്‌ബാക്ക് എഴുതുക",
    feedbackPlaceholder: "നിങ്ങൾക്ക് എന്താണ് ഇഷ്ടപ്പെട്ടതെന്നോ അല്ലെങ്കിൽ ഞങ്ങൾ എങ്ങനെ മെച്ചപ്പെടുത്താമെന്നോ ഞങ്ങളോട് പറയുക...",
    submitBtn: "ഫീഡ്‌ബാക്ക് സമർപ്പിക്കുക",
    submitting: "സമർപ്പിക്കുന്നു...",
    successTitle: "നന്ദി!",
    successMessage: "നിങ്ങളുടെ പ്രതികരണം രേഖപ്പെടുത്തിയിട്ടുണ്ട്.",
    submitAnotherBtn: "മറ്റൊരു പ്രതികരണം സമർപ്പിക്കുക",
    scanTitle: "ഫീഡ്‌ബാക്ക് നൽകാൻ സ്കാൻ ചെയ്യുക"
  },
  pa: {
    title: "ਗਾਹਕ ਫੀਡਬੈਕ",
    subtitle: "ਅਸੀਂ ਤੁਹਾਡੇ ਅਨੁਭਵ ਦੀ ਕਦਰ ਕਰਦੇ ਹਾਂ! ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਅਸੀਂ ਅੱਜ ਕਿਵੇਂ ਕੀਤਾ।",
    nameLabel: "ਪੂਰਾ ਨਾਮ",
    namePlaceholder: "ਜੌਨ ਡੋ",
    emailLabel: "ਈਮੇਲ ਪਤਾ (ਵਿਕਲਪਿਕ)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "ਆਪਣੇ ਸਮੁੱਚੇ ਅਨੁਭਵ ਨੂੰ ਦਰਜਾ ਦਿਓ",
    behaviorLabel: "ਕਰਮਚਾਰੀ ਦਾ ਵਿਵਹਾਰ",
    behaviorOptions: {
      Excellent: "ਸ਼ਾਨਦਾਰ",
      Good: "ਵਧੀਆ",
      Average: "ਔਸਤ",
      Poor: "ਮਾੜਾ"
    },
    feedbackLabel: "ਆਪਣਾ ਫੀਡਬੈਕ ਲਿਖੋ",
    feedbackPlaceholder: "ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਨੂੰ ਕੀ ਪਸੰਦ ਆਇਆ ਜਾਂ ਅਸੀਂ ਕਿਵੇਂ ਸੁਧਾਰ ਕਰ ਸਕਦੇ ਹਾਂ...",
    submitBtn: "ਫੀਡਬੈਕ ਜਮ੍ਹਾਂ ਕਰੋ",
    submitting: "ਜਮ੍ਹਾਂ ਕਰ ਰਿਹਾ ਹੈ...",
    successTitle: "ਧੰਨਵਾਦ!",
    successMessage: "ਤੁਹਾਡਾ ਜਵਾਬ ਦਰਜ ਕੀਤਾ ਗਿਆ ਹੈ।",
    submitAnotherBtn: "ਇੱਕ ਹੋਰ ਜਵਾਬ ਦਰਜ ਕਰੋ",
    scanTitle: "ਫੀਡਬੈਕ ਦੇਣ ਲਈ ਸਕੈਨ ਕਰੋ"
  },
  ur: {
    title: "کسٹمر کی رائے",
    subtitle: "ہم آپ کے تجربے کی قدر کرتے ہیں! براہ کرم ہمیں بتائیں کہ ہم نے آج کیسا کام کیا۔",
    nameLabel: "پورا نام",
    namePlaceholder: "جان ڈو",
    emailLabel: "ای میل ایڈریس (اختیاری)",
    emailPlaceholder: "john@example.com",
    ratingLabel: "اپنے مجموعی تجربے کی درجہ بندی کریں",
    behaviorLabel: "ملازم کا رویہ",
    behaviorOptions: {
      Excellent: "بہترین",
      Good: "اچھا",
      Average: "اوسط",
      Poor: "خراب"
    },
    feedbackLabel: "اپنی رائے لکھیں",
    feedbackPlaceholder: "ہمیں بتائیں کہ آپ کو کیا پسند آیا یا ہم کیسے بہتری لا سکتے ہیں...",
    submitBtn: "رائے جمع کروائیں",
    submitting: "جمع کر رہا ہے...",
    successTitle: "شکریہ!",
    successMessage: "آپ کا جواب ریکارڈ کر لیا گیا ہے۔",
    submitAnotherBtn: "ایک اور جواب جمع کروائیں",
    scanTitle: "رائے دینے کے لیے اسکین کریں"
  }
};
