import type { SupportedLang } from '../types/cms';

export interface TranslationDictionary {
  nav: {
    services: string;
    projects: string;
    process: string;
    insights: string;
    contact: string;
    startProject: string;
    about: string;
    technologies: string;
    testimonials: string;
    faq: string;
    legal: string;
  };
  hero: {
    tagline: string;
    headline: string;
    subtitle: string;
    exploreServices: string;
    startProject: string;
    scrollPrompt: string;
  };
  sections: {
    introEyebrow: string;
    introHeading: string;
    introBody: string;
    servicesHeading: string;
    servicesSub: string;
    projectsHeading: string;
    projectsSub: string;
    whyHeading: string;
    whySub: string;
    techHeading: string;
    techSub: string;
    processHeading: string;
    processSub: string;
    testimonialsHeading: string;
    testimonialsSub: string;
    benefitsHeading: string;
    faqHeading: string;
    ctaHeading: string;
    ctaBody: string;
    viewAll: string;
    learnMore: string;
  };
  contact: {
    heading: string;
    subheading: string;
    serviceLabel: string;
    servicePlaceholder: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    budgetLabel: string;
    timelineLabel: string;
    descriptionLabel: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    whatsappCta: string;
    emailCta: string;
  };
  cookie: {
    bannerTitle: string;
    bannerText: string;
    acceptAll: string;
    rejectOptional: string;
    customize: string;
    savePreferences: string;
    withdraw: string;
    necessaryLabel: string;
    necessaryDesc: string;
    analyticsLabel: string;
    analyticsDesc: string;
    marketingLabel: string;
    marketingDesc: string;
  };
  footer: {
    rights: string;
    tagline: string;
    servicesCol: string;
    companyCol: string;
    legalCol: string;
    privacy: string;
    terms: string;
    cookies: string;
    legalDocs: string;
    manageCookies: string;
  };
}

export const TRANSLATIONS: Record<SupportedLang, TranslationDictionary> = {
  en: {
    nav: {
      services: 'Services',
      projects: 'Projects',
      process: 'Process',
      insights: 'Insights',
      contact: 'Contact',
      startProject: 'Start a Project',
      about: 'About Us',
      technologies: 'Technologies',
      testimonials: 'Testimonials',
      faq: 'FAQ',
      legal: 'Legal Documents',
    },
    hero: {
      tagline: '52 Tech Solutions · Engineering Tomorrow.',
      headline: 'Software built with architectural precision.',
      subtitle:
        'We design and ship custom business software, high-speed web platforms, native Android apps, AI automation, cloud systems, and GST billing & inventory engines.',
      exploreServices: 'Explore Services',
      startProject: 'Start a Project',
      scrollPrompt: 'Scroll to explore',
    },
    sections: {
      introEyebrow: 'Engineering Practice',
      introHeading: 'Reliable systems built around real business rules.',
      introBody:
        '52 Tech Solutions partners with founders, distributors, and growing teams to replace fragile spreadsheets and bloated templates with fast, maintainable software.',
      servicesHeading: 'Core Engineering Capabilities',
      servicesSub: 'Six focused practices engineered for operational speed, security, and long-term ownership.',
      projectsHeading: 'Selected Builds & Architectures',
      projectsSub: 'Production deployments and transparent reference architectures across web, Android, and billing.',
      whyHeading: 'Why Organizations Build With Us',
      whySub: 'Direct senior engineering, clean decoupled security, and zero template compromises.',
      techHeading: 'Technology Stack',
      techSub: 'Proven, maintainable runtimes chosen for speed, low operating cost, and reliability.',
      processHeading: 'Engineering Delivery Process',
      processSub: 'A transparent five-stage workflow from system blueprint to verified production launch.',
      testimonialsHeading: 'Partner Perspectives',
      testimonialsSub: 'Feedback from operational teams and technical engagements.',
      benefitsHeading: 'Measurable Operational Outcomes',
      faqHeading: 'Frequently Asked Questions',
      ctaHeading: 'Ready to build software that fits your workflow?',
      ctaBody: 'Share your technical requirements or message our team directly on WhatsApp or email.',
      viewAll: 'View All',
      learnMore: 'Explore Capability',
    },
    contact: {
      heading: 'Start a Project',
      subheading: 'Tell us what you need to build. Every enquiry is reviewed directly by our engineering team.',
      serviceLabel: 'Required Service',
      servicePlaceholder: 'Select a service area',
      nameLabel: 'Full Name',
      emailLabel: 'Work Email',
      phoneLabel: 'Phone / WhatsApp (Optional)',
      budgetLabel: 'Estimated Budget (Optional)',
      timelineLabel: 'Target Timeline (Optional)',
      descriptionLabel: 'Project Description',
      submitButton: 'Send Project Enquiry',
      submitting: 'Sending Enquiry...',
      successTitle: 'Enquiry Received',
      successBody: 'Thank you. Your project details have been securely logged and our team will respond promptly.',
      whatsappCta: 'Chat on WhatsApp',
      emailCta: 'Email Directly',
    },
    cookie: {
      bannerTitle: 'Cookie & Privacy Preferences',
      bannerText:
        'We use strictly necessary storage to remember your language and consent choices. Optional analytics and marketing remain disabled unless you opt in.',
      acceptAll: 'Accept All',
      rejectOptional: 'Reject Optional',
      customize: 'Customize',
      savePreferences: 'Save Preferences',
      withdraw: 'Withdraw Consent',
      necessaryLabel: 'Strictly Necessary',
      necessaryDesc: 'Required for language preference, security tokens, and storing your consent choice.',
      analyticsLabel: 'Performance Analytics',
      analyticsDesc: 'Helps measure page load speed and anonymized navigation flows.',
      marketingLabel: 'Campaign Attribution',
      marketingDesc: 'Measures referral source effectiveness without selling personal records.',
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'Engineering Tomorrow.',
      servicesCol: 'Services',
      companyCol: 'Company',
      legalCol: 'Legal & Compliance',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cookies: 'Cookie Policy',
      legalDocs: 'Legal Document Center',
      manageCookies: 'Cookie Preferences',
    },
  },
  hi: {
    nav: {
      services: 'सेवाएँ',
      projects: 'प्रोजेक्ट्स',
      process: 'प्रक्रिया',
      insights: 'ब्लॉग',
      contact: 'संपर्क',
      startProject: 'प्रोजेक्ट शुरू करें',
      about: 'हमारे बारे में',
      technologies: 'तकनीक',
      testimonials: 'प्रशंसापत्र',
      faq: 'सवाल-जवाब',
      legal: 'कानूनी दस्तावेज़',
    },
    hero: {
      tagline: '52 Tech Solutions · इंजीनियरिंग टुमॉरो.',
      headline: 'सटीक आर्किटेक्चर के साथ निर्मित विश्वसनीय सॉफ़्टवेयर।',
      subtitle:
        'हम कस्टम बिज़नेस सॉफ़्टवेयर, तेज़ वेब प्लेटफ़ॉर्म, नेटिव Android ऐप, AI ऑटोमेशन, क्लाउड सिस्टम और GST बिलिंग व इन्वेंटरी सॉफ़्टवेयर बनाते हैं।',
      exploreServices: 'सेवाएँ देखें',
      startProject: 'प्रोजेक्ट शुरू करें',
      scrollPrompt: 'नीचे स्क्रॉल करें',
    },
    sections: {
      introEyebrow: 'इंजीनियरिंग अभ्यास',
      introHeading: 'आपके वास्तविक व्यवसाय नियमों के अनुरूप मज़बूत सिस्टम।',
      introBody:
        '52 Tech Solutions संस्थापकों, वितरकों और उद्यमों के साथ मिलकर जटिल स्प्रेडशीट और धीमे टेम्पलेट्स को तेज़, सुरक्षित और रखरखाव योग्य सॉफ़्टवेयर में बदलता है।',
      servicesHeading: 'हमारी मुख्य इंजीनियरिंग सेवाएँ',
      servicesSub: 'परिचालन गति, सुरक्षा और पूर्ण स्वामित्व के लिए डिज़ाइन किए गए छह विशेषज्ञ क्षेत्र।',
      projectsHeading: 'चयनित प्रोजेक्ट्स और आर्किटेक्चर',
      projectsSub: 'वेब, Android और बिलिंग सिस्टम में वास्तविक निर्माण व संदर्भ आर्किटेक्चर।',
      whyHeading: 'संगठन हमारे साथ क्यों निर्माण करते हैं',
      whySub: 'सीधा सीनियर इंजीनियरिंग मार्गदर्शन, सुरक्षित डेटाबेस नियम और बिना टेम्पलेट समझौते।',
      techHeading: 'तकनीकी स्टैक',
      techSub: 'गति, कम संचालन लागत और विश्वसनीयता के लिए चुनी गई आधुनिक तकनीकें।',
      processHeading: 'सॉफ़्टवेयर निर्माण प्रक्रिया',
      processSub: 'सिस्टम ब्लूप्रिंट से लेकर सुरक्षित लाइव लॉन्च तक पांच-चरणीय पारदर्शी कार्यप्रणाली।',
      testimonialsHeading: 'साझेदारों के अनुभव',
      testimonialsSub: 'परिचालन टीमों और तकनीकी सहयोग से प्राप्त वास्तविक प्रतिक्रिया।',
      benefitsHeading: 'व्यावसायिक लाभ',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      ctaHeading: 'अपने व्यवसाय के अनुरूप सॉफ़्टवेयर बनाने के लिए तैयार हैं?',
      ctaBody: 'अपनी आवश्यकताएँ साझा करें या WhatsApp अथवा ईमेल पर सीधे हमारी टीम से जुड़ें।',
      viewAll: 'सभी देखें',
      learnMore: 'विस्तार से देखें',
    },
    contact: {
      heading: 'प्रोजेक्ट शुरू करें',
      subheading: 'बताएँ कि आप क्या बनवाना चाहते हैं। हर पूछताछ की समीक्षा सीधे हमारी इंजीनियरिंग टीम करती है।',
      serviceLabel: 'आवश्यक सेवा',
      servicePlaceholder: 'सेवा चुनें',
      nameLabel: 'पूरा नाम',
      emailLabel: 'कार्य ईमेल',
      phoneLabel: 'फ़ोन / WhatsApp (वैकल्पिक)',
      budgetLabel: 'अनुमानित बजट (वैकल्पिक)',
      timelineLabel: 'अपेक्षित समयसीमा (वैकल्पिक)',
      descriptionLabel: 'प्रोजेक्ट विवरण',
      submitButton: 'पूछताछ भेजें',
      submitting: 'भेजा जा रहा है...',
      successTitle: 'पूछताछ प्राप्त हुई',
      successBody: 'धन्यवाद। आपका प्रोजेक्ट विवरण सुरक्षित रूप से दर्ज कर लिया गया है और हमारी टीम शीघ्र संपर्क करेगी।',
      whatsappCta: 'WhatsApp पर बात करें',
      emailCta: 'सीधे ईमेल करें',
    },
    cookie: {
      bannerTitle: 'कुकी और गोपनीयता प्राथमिकताएँ',
      bannerText:
        'हम आपकी भाषा और सहमति प्राथमिकता सहेजने के लिए आवश्यक स्टोरेज का उपयोग करते हैं। वैकल्पिक एनालिटिक्स आपकी अनुमति के बिना बंद रहता है।',
      acceptAll: 'सभी स्वीकार करें',
      rejectOptional: 'वैकल्पिक अस्वीकार करें',
      customize: 'अनुकूलित करें',
      savePreferences: 'प्राथमिकता सहेजें',
      withdraw: 'सहमति वापस लें',
      necessaryLabel: 'अत्यंत आवश्यक',
      necessaryDesc: 'भाषा चयन, सुरक्षा टोकन और आपकी सहमति स्थिति सहेजने के लिए आवश्यक।',
      analyticsLabel: 'प्रदर्शन विश्लेषण',
      analyticsDesc: 'पेज लोड गति और अनाम नेविगेशन प्रवाह मापने में मदद करता है।',
      marketingLabel: 'अभियान मूल्यांकन',
      marketingDesc: 'बिना व्यक्तिगत डेटा बेचे रेफरल स्रोतों की प्रभावशीलता मापता है।',
    },
    footer: {
      rights: 'सर्वाधिकार सुरक्षित।',
      tagline: 'इंजीनियरिंग टुमॉरो.',
      servicesCol: 'सेवाएँ',
      companyCol: 'कंपनी',
      legalCol: 'कानूनी व नीतियाँ',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम एवं शर्तें',
      cookies: 'कुकी नीति',
      legalDocs: 'कानूनी दस्तावेज़ केंद्र',
      manageCookies: 'कुकी प्राथमिकताएँ',
    },
  },
  mr: {
    nav: {
      services: 'सेवा',
      projects: 'प्रकल्प',
      process: 'प्रक्रिया',
      insights: 'लेख',
      contact: 'संपर्क',
      startProject: 'प्रकल्प सुरू करा',
      about: 'आमच्याबद्दल',
      technologies: 'तंत्रज्ञान',
      testimonials: 'अभिप्राय',
      faq: 'नेहमीचे प्रश्न',
      legal: 'कायदेशीर दस्तऐवज',
    },
    hero: {
      tagline: '52 Tech Solutions · इंजिनिअरिंग टुमॉरो.',
      headline: 'अचूक आर्किटेक्चरसह घडवलेले आधुनिक सॉफ्टवेअर.',
      subtitle:
        'आम्ही कस्टम बिझनेस सॉफ्टवेअर, वेगवान वेब प्लॅटफॉर्म्स, नेटिव्ह Android अ‍ॅप्स, AI ऑटोमेशन, क्लाउड सोल्यूशन्स आणि GST बिलिंग व इन्व्हेंटरी प्रणाली तयार करतो.',
      exploreServices: 'सेवा पहा',
      startProject: 'प्रकल्प सुरू करा',
      scrollPrompt: 'खाली स्क्रोल करा',
    },
    sections: {
      introEyebrow: 'इंजिनिअरिंग कार्यपद्धती',
      introHeading: 'तुमच्या प्रत्यक्ष व्यवसाय नियमांनुसार उभारलेल्या मजबूत प्रणाली.',
      introBody:
        '52 Tech Solutions उद्योजक आणि वितरण व्यवसायांसोबत काम करून किचकट स्प्रेडशीट्सऐवजी वेगवान, सुरक्षित आणि विश्वासार्ह सॉफ्टवेअर निर्माण करते.',
      servicesHeading: 'मुख्य इंजिनिअरिंग सेवा',
      servicesSub: 'कार्यक्षमता, सुरक्षितता आणि पूर्ण तांत्रिक मालकीसाठी तयार केलेले सहा विभाग.',
      projectsHeading: 'निवडक प्रकल्प आणि आर्किटेक्चर',
      projectsSub: 'वेब, Android आणि बिलिंग क्षेत्रातील प्रत्यक्ष प्रकल्प आणि संदर्भ आर्किटेक्चर.',
      whyHeading: 'उद्योग आमच्यासोबत काम का करतात',
      whySub: 'थेट अनुभवी इंजिनिअरिंग, सुरक्षित डेटाबेस रचना आणि टेम्पलेटशिवाय अचूक बांधणी.',
      techHeading: 'तंत्रज्ञान स्टॅक',
      techSub: 'वेग, कमी देखभाल खर्च आणि स्थिरतेसाठी निवडलेले आधुनिक तंत्रज्ञान.',
      processHeading: 'प्रकल्प विकास प्रक्रिया',
      processSub: 'प्रारंभिक आराखड्यापासून सुरक्षित लाइव्ह लाँचपर्यंत पाच टप्प्यांची स्पष्ट कार्यपद्धती.',
      testimonialsHeading: 'ग्राहक आणि भागीदार अभिप्राय',
      testimonialsSub: 'प्रत्यक्ष व्यवसाय संघांकडून मिळालेले अनुभव.',
      benefitsHeading: 'व्यावसायिक फायदे',
      faqHeading: 'वारंवार विचारले जाणारे प्रश्न',
      ctaHeading: 'तुमच्या व्यवसायासाठी सानुकूल सॉफ्टवेअर तयार करायचे आहे का?',
      ctaBody: 'तुमच्या गरजा पाठवा किंवा WhatsApp आणि ईमेलद्वारे थेट आमच्या टीमशी संपर्क साधा.',
      viewAll: 'सर्व पहा',
      learnMore: 'अधिक माहिती',
    },
    contact: {
      heading: 'प्रकल्प सुरू करा',
      subheading: 'तुम्हाला काय तयार करायचे आहे ते आम्हाला कळवा. प्रत्येक चौकशीची आमची तांत्रिक टीम थेट तपासणी करते.',
      serviceLabel: 'आवश्यक सेवा',
      servicePlaceholder: 'सेवा निवडा',
      nameLabel: 'पूर्ण नाव',
      emailLabel: 'ईमेल पत्ता',
      phoneLabel: 'फोन / WhatsApp (ऐच्छिक)',
      budgetLabel: 'अंदाजे बजेट (ऐच्छिक)',
      timelineLabel: 'अपेक्षित कालावधी (ऐच्छिक)',
      descriptionLabel: 'प्रकल्पाचे वर्णन',
      submitButton: 'चौकशी पाठवा',
      submitting: 'पाठवत आहे...',
      successTitle: 'चौकशी प्राप्त झाली',
      successBody: 'धन्यवाद. तुमचा प्रकल्प तपशील सुरक्षितपणे नोंदवला गेला आहे; आमची टीम लवकरच संपर्क साधेल.',
      whatsappCta: 'WhatsApp वर संवाद साधा',
      emailCta: 'थेट ईमेल करा',
    },
    cookie: {
      bannerTitle: 'कुकी आणि गोपनीयता प्राधान्ये',
      bannerText:
        'तुमची भाषा आणि संमती प्राधान्य जतन करण्यासाठी आम्ही आवश्यक स्टोरेज वापरतो. ऐच्छिक विश्लेषणे तुमच्या परवानगीशिवाय बंद राहतात.',
      acceptAll: 'सर्व स्वीकारा',
      rejectOptional: 'ऐच्छिक नाकारा',
      customize: 'सानुकूलित करा',
      savePreferences: 'प्राधान्ये जतन करा',
      withdraw: 'संमती मागे घ्या',
      necessaryLabel: 'अत्यावश्यक',
      necessaryDesc: 'भाषा निवड, सुरक्षा आणि संमती स्थिती जतन करण्यासाठी आवश्यक.',
      analyticsLabel: 'कार्यप्रदर्शन विश्लेषण',
      analyticsDesc: 'पृष्ठाचा वेग आणि निनावी नेव्हिगेशन मोजण्यासाठी उपयुक्त.',
      marketingLabel: 'मोहीम मूल्यांकन',
      marketingDesc: 'वैयक्तिक डेटा न विकता संदर्भ स्रोतांची कार्यक्षमता मोजते.',
    },
    footer: {
      rights: 'सर्व हक्क राखीव.',
      tagline: 'इंजिनिअरिंग टुमॉरो.',
      servicesCol: 'सेवा',
      companyCol: 'कंपनी',
      legalCol: 'कायदेशीर दस्तऐवज',
      privacy: 'गोपनीयता धोरण',
      terms: 'अटी व शर्ती',
      cookies: 'कुकी धोरण',
      legalDocs: 'कायदेशीर दस्तऐवज केंद्र',
      manageCookies: 'कुकी प्राधान्ये',
    },
  },
};
