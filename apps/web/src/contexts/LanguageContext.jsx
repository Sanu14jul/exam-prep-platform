import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    features: 'Features',
    pricing: 'Pricing',
    about: 'About',
    contact: 'Contact',
    login: 'Login',
    signup: 'Sign Up',
    dashboard: 'Dashboard',
    profile: 'Profile',
    logout: 'Logout',
    
    // Hero
    heroTitle: 'Ace Your Competitive Exams with ExamEase India',
    heroSubtitle: 'Professional image resizing for exam applications and comprehensive current affairs magazines',
    getStarted: 'Get started',
    learnMore: 'Learn more',
    
    // Features
    imageResizer: 'Image Resizer',
    magazineSubscription: 'Magazine Subscription',
    imageResizerDesc: 'Resize photos, signatures, and documents to meet exact exam specifications',
    magazineDesc: 'Access monthly current affairs magazines for competitive exam preparation',
    
    // Pricing
    free: 'Free',
    premium: 'Premium',
    perMonth: '/month',
    subscribe: 'Subscribe',
    
    // Common
    loading: 'Loading',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save changes',
    delete: 'Delete',
    edit: 'Edit',
    download: 'Download',
    upload: 'Upload',
    
    // Auth
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot password?',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    
    // Messages
    success: 'Success',
    error: 'Error',
    changesSaved: 'Changes saved',
    somethingWentWrong: 'Something went wrong',
  },
  hi: {
    // Navigation
    home: 'होम',
    features: 'विशेषताएं',
    pricing: 'मूल्य निर्धारण',
    about: 'हमारे बारे में',
    contact: 'संपर्क करें',
    login: 'लॉगिन',
    signup: 'साइन अप',
    dashboard: 'डैशबोर्ड',
    profile: 'प्रोफ़ाइल',
    logout: 'लॉगआउट',
    
    // Hero
    heroTitle: 'ExamEase India के साथ अपनी प्रतियोगी परीक्षाओं में सफल हों',
    heroSubtitle: 'परीक्षा आवेदनों के लिए पेशेवर छवि आकार बदलना और व्यापक करंट अफेयर्स पत्रिकाएं',
    getStarted: 'शुरू करें',
    learnMore: 'और जानें',
    
    // Features
    imageResizer: 'इमेज रिसाइज़र',
    magazineSubscription: 'पत्रिका सदस्यता',
    imageResizerDesc: 'सटीक परीक्षा विनिर्देशों को पूरा करने के लिए फोटो, हस्ताक्षर और दस्तावेज़ का आकार बदलें',
    magazineDesc: 'प्रतियोगी परीक्षा की तैयारी के लिए मासिक करंट अफेयर्स पत्रिकाओं तक पहुंच',
    
    // Pricing
    free: 'मुफ़्त',
    premium: 'प्रीमियम',
    perMonth: '/माह',
    subscribe: 'सदस्यता लें',
    
    // Common
    loading: 'लोड हो रहा है',
    submit: 'जमा करें',
    cancel: 'रद्द करें',
    save: 'परिवर्तन सहेजें',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    download: 'डाउनलोड',
    upload: 'अपलोड',
    
    // Auth
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'पासवर्ड भूल गए?',
    dontHaveAccount: 'खाता नहीं है?',
    alreadyHaveAccount: 'पहले से खाता है?',
    
    // Messages
    success: 'सफलता',
    error: 'त्रुटि',
    changesSaved: 'परिवर्तन सहेजे गए',
    somethingWentWrong: 'कुछ गलत हो गया',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'hi')) {
      setLanguage(savedLanguage);
    }
  }, []);
  
  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'hi' : 'en';
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };
  
  const t = (key) => {
    return translations[language][key] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};