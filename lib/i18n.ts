'use client'

import { useState, useEffect, createContext, useContext } from 'react'

type Language = 'en' | 'ne'

const translations = {
  en: {
    'hero.tagline': 'Ideas, debate, and accountability—together.',
    'hero.subtitle': 'A platform for meaningful discourse, fact-checking, and policy analysis that shapes Nepal\'s future.',
    'hero.watchButton': 'Watch Our Latest',
    'hero.contributeButton': 'Contribute Ideas',
    
    'pillars.transparency': 'Transparency',
    'pillars.transparencyDesc': 'Open processes and clear methodology in all our analysis.',
    'pillars.inclusivity': 'Inclusivity',
    'pillars.inclusivityDesc': 'Diverse voices and perspectives from all backgrounds.',
    'pillars.evidence': 'Evidence',
    'pillars.evidenceDesc': 'Data-driven insights and factual foundations.',
    
    'marquee.debates': 'debates',
    'marquee.factChecks': 'fact-checks',
    'marquee.youthVoices': 'youth voices',
    'marquee.localIssues': 'local issues',
    'marquee.policyExplainers': 'policy explainers',
    
    'problem.title': 'Nepal Needs Better Public Discourse',
    'problem.description': 'From misinformation to polarization, our public conversations need more depth, accuracy, and inclusivity.',
    'problem.challenge1Title': 'Information Fragmentation',
    'problem.challenge1Desc': 'Critical issues get lost in noise, making it hard for citizens to stay informed.',
    'problem.challenge2Title': 'Limited Youth Engagement',
    'problem.challenge2Desc': 'Young voices are often missing from important policy discussions.',
    
    'credibility.title': 'Our Commitment to Credibility',
    'credibility.principlesTitle': 'Editorial Principles',
    'credibility.principle1Title': 'Fact-First Approach',
    'credibility.principle1Desc': 'Every claim is researched and verified through multiple sources.',
    'credibility.principle2Title': 'Nonpartisan Analysis',
    'credibility.principle2Desc': 'We critique ideas and policies, not parties or personalities.',
    'credibility.principle3Title': 'Community Moderation',
    'credibility.principle3Desc': 'Transparent guidelines with community input on content decisions.',
    'credibility.fundingTitle': 'Funding & Independence',
    'credibility.fundingDesc': 'We operate on a zero-cost model using free-tier services, ensuring complete editorial independence.',
    'credibility.communityNote': 'Community-driven, zero cost. No ads, no sponsors, no bias.',
    
    'form.title': 'Submit Your Idea',
    'form.fields.ideaTitle': 'Idea Title',
    'form.fields.category': 'Category',
    'form.fields.summary': 'Summary',
    'form.fields.impactScope': 'Impact Scope',
    'form.fields.evidenceLinks': 'Evidence Links',
    'form.fields.ageBracket': 'Age Bracket',
    'form.fields.anonymous': 'Submit anonymously',
    'form.fields.consentPublish': 'I consent to publish this idea',
    
    'form.placeholders.ideaTitle': 'Enter a clear, descriptive title',
    'form.placeholders.selectCategory': 'Select a category',
    'form.placeholders.summary': 'Provide a detailed summary of your idea...',
    'form.placeholders.selectScope': 'Select impact scope',
    'form.placeholders.evidenceLinks': 'Comma-separated links to supporting evidence',
    'form.placeholders.selectAge': 'Select your age bracket',
    
    'form.categories.debate': 'Debate Topic',
    'form.categories.factCheck': 'Fact Check Request',
    'form.categories.policyExplainer': 'Policy Explainer',
    'form.categories.localIssue': 'Local Issue',
    'form.categories.youthVoice': 'Youth Voice',
    'form.categories.other': 'Other',
    
    'form.scopes.local': 'Local',
    'form.scopes.provincial': 'Provincial',
    'form.scopes.national': 'National',
    
    'form.ages.under18': 'Under 18',
    'form.ages.age1824': '18-24',
    'form.ages.age2534': '25-34',
    'form.ages.age3544': '35-44',
    'form.ages.age4554': '45-54',
    'form.ages.age5564': '55-64',
    'form.ages.age65plus': '65+',
    
    'form.submit': 'Submit Idea',
    'form.submitting': 'Submitting...',
    
    'form.errors.titleRequired': 'Title is required',
    'form.errors.categoryRequired': 'Category is required',
    'form.errors.summaryRequired': 'Summary is required',
    'form.errors.summaryTooLong': 'Summary must be 500 characters or less',
    'form.errors.impactRequired': 'Impact scope is required',
    'form.errors.consentRequired': 'Consent to publish is required',
    'form.errors.submitFailed': 'Failed to submit. Please try again.',
    
    'form.success.title': 'Idea Submitted Successfully!',
    'form.success.message': 'Thank you for contributing. Download your submission for your records:',
    'form.success.downloadJson': 'Download JSON',
    'form.success.downloadCsv': 'Download CSV',
    'form.success.submitAnother': 'Submit Another Idea',
    
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How are ideas selected for analysis?',
    'faq.a1': 'Ideas are evaluated based on public interest, impact potential, and available evidence. We prioritize topics that benefit from deeper analysis.',
    'faq.q2': 'How do you ensure accuracy?',
    'faq.a2': 'We use multiple source verification, cite all claims, and welcome corrections from the community. Our methodology is transparent and open to scrutiny.',
    'faq.q3': 'Can I remain anonymous?',
    'faq.a3': 'Yes, you can choose to submit ideas anonymously. Your identity will not be shared or published.',
    'faq.q4': 'How is this platform funded?',
    'faq.a4': 'We operate on free-tier services (Vercel, Supabase) with zero costs, ensuring complete editorial independence.',
    'faq.q5': 'How can I get involved?',
    'faq.a5': 'Submit ideas, share feedback, and help spread the word. We\'re building a community-driven platform.',
    
    'footer.mission': 'Building Nepal\'s platform for informed, inclusive, and evidence-based public discourse.',
    'footer.quickLinks': 'Quick Links',
    'footer.submitIdea': 'Submit Idea',
    'footer.watchVideos': 'Watch Videos',
    'footer.about': 'About',
    'footer.communityDriven': 'Community-driven',
    'footer.zeroCost': 'Zero cost',
    'footer.rights': 'All rights reserved.',
  },
  ne: {
    'hero.tagline': 'विचार, बहस र जवाफदेहिता—सँगै।',
    'hero.subtitle': 'नेपालको भविष्य निर्माण गर्ने अर्थपूर्ण छलफल, तथ्य-परीक्षण र नीति विश्लेषणको प्लेटफर्म।',
    'hero.watchButton': 'हाम्रो नयाँ भिडियो हेर्नुहोस्',
    'hero.contributeButton': 'विचार योगदान गर्नुहोस्',
    
    'pillars.transparency': 'पारदर्शिता',
    'pillars.transparencyDesc': 'हाम्रो सबै विश्लेषणमा खुला प्रक्रिया र स्पष्ट कार्यविधि।',
    'pillars.inclusivity': 'समावेशिता',
    'pillars.inclusivityDesc': 'सबै पृष्ठभूमिका विविध आवाज र दृष्टिकोण।',
    'pillars.evidence': 'प्रमाण',
    'pillars.evidenceDesc': 'डेटा-आधारित अन्तरदृष्टि र तथ्यपरक आधार।',
    
    'marquee.debates': 'बहस',
    'marquee.factChecks': 'तथ्य-परीक्षण',
    'marquee.youthVoices': 'युवा आवाज',
    'marquee.localIssues': 'स्थानीय समस्या',
    'marquee.policyExplainers': 'नीति व्याख्या',
    
    'problem.title': 'नेपाललाई राम्रो सार्वजनिक बहसको आवश्यकता छ',
    'problem.description': 'गलत सूचनादेखि ध्रुवीकरणसम्म, हाम्रो सार्वजनिक कुराकानीमा अधिक गहिराइ, सटीकता र समावेशिता चाहिन्छ।',
    'problem.challenge1Title': 'सूचना विखण्डन',
    'problem.challenge1Desc': 'महत्वपूर्ण मुद्दाहरू हल्लामा हराउँछन्, नागरिकहरूलाई जानकार रहन गाह्रो बनाउँछ।',
    'problem.challenge2Title': 'सीमित युवा सहभागिता',
    'problem.challenge2Desc': 'महत्वपूर्ण नीतिगत छलफलहरूमा युवाहरूको आवाज प्रायः हराउँछ।',
    
    'credibility.title': 'हाम्रो विश्वसनीयताप्रतिको प्रतिबद्धता',
    'credibility.principlesTitle': 'सम्पादकीय सिद्धान्तहरू',
    'credibility.principle1Title': 'तथ्य-प्रथम दृष्टिकोण',
    'credibility.principle1Desc': 'हरेक दाबी धेरै स्रोतहरूबाट अनुसन्धान र प्रमाणित गरिन्छ।',
    'credibility.principle2Title': 'निष्पक्ष विश्लेषण',
    'credibility.principle2Desc': 'हामी विचार र नीतिहरूको आलोचना गर्छौं, दल वा व्यक्तित्वको होइन।',
    'credibility.principle3Title': 'सामुदायिक संयम',
    'credibility.principle3Desc': 'सामग्री निर्णयहरूमा सामुदायिक इनपुटसहित पारदर्शी दिशानिर्देशहरू।',
    'credibility.fundingTitle': 'कोष र स्वतन्त्रता',
    'credibility.fundingDesc': 'हामी फ्री-टियर सेवाहरू प्रयोग गरेर शून्य लागत मोडेलमा काम गर्छौं, पूर्ण सम्पादकीय स्वतन्त्रता सुनिश्चित गर्दै।',
    'credibility.communityNote': 'समुदायद्वारा संचालित, शून्य लागत। कुनै विज्ञापन, कुनै प्रायोजक, कुनै पूर्वाग्रह छैन।',
    
    'form.title': 'आफ्नो विचार पेश गर्नुहोस्',
    'form.fields.ideaTitle': 'विचारको शीर्षक',
    'form.fields.category': 'श्रेणी',
    'form.fields.summary': 'सारांश',
    'form.fields.impactScope': 'प्रभाव क्षेत्र',
    'form.fields.evidenceLinks': 'प्रमाण लिङ्कहरू',
    'form.fields.ageBracket': 'उमेर समूह',
    'form.fields.anonymous': 'गुमनाम रूपमा पेश गर्नुहोस्',
    'form.fields.consentPublish': 'म यो विचार प्रकाशन गर्न सहमत छु',
    
    'form.placeholders.ideaTitle': 'स्पष्ट र वर्णनात्मक शीर्षक प्रविष्ट गर्नुहोस्',
    'form.placeholders.selectCategory': 'श्रेणी चयन गर्नुहोस्',
    'form.placeholders.summary': 'तपाईंको विचारको विस्तृत सारांश प्रदान गर्नुहोस्...',
    'form.placeholders.selectScope': 'प्रभाव क्षेत्र चयन गर्नुहोस्',
    'form.placeholders.evidenceLinks': 'सहायक प्रमाणका कमाले छुट्याइएका लिङ्कहरू',
    'form.placeholders.selectAge': 'आफ्नो उमेर समूह चयन गर्नुहोस्',
    
    'form.categories.debate': 'बहस विषय',
    'form.categories.factCheck': 'तथ्य-परीक्षण अनुरोध',
    'form.categories.policyExplainer': 'नीति व्याख्याता',
    'form.categories.localIssue': 'स्थानीय समस्या',
    'form.categories.youthVoice': 'युवा आवाज',
    'form.categories.other': 'अन्य',
    
    'form.scopes.local': 'स्थानीय',
    'form.scopes.provincial': 'प्रादेशिक',
    'form.scopes.national': 'राष्ट्रिय',
    
    'form.ages.under18': '१८ वर्ष मुनि',
    'form.ages.age1824': '१८-२४',
    'form.ages.age2534': '२५-३४',
    'form.ages.age3544': '३५-४४',
    'form.ages.age4554': '४५-५४',
    'form.ages.age5564': '५५-६४',
    'form.ages.age65plus': '६५+',
    
    'form.submit': 'विचार पेश गर्नुहोस्',
    'form.submitting': 'पेश गर्दै...',
    
    'form.errors.titleRequired': 'शीर्षक आवश्यक छ',
    'form.errors.categoryRequired': 'श्रेणी आवश्यक छ',
    'form.errors.summaryRequired': 'सारांश आवश्यक छ',
    'form.errors.summaryTooLong': 'सारांश ५०० वर्ण वा कम हुनुपर्छ',
    'form.errors.impactRequired': 'प्रभाव क्षेत्र आवश्यक छ',
    'form.errors.consentRequired': 'प्रकाशन सहमति आवश्यक छ',
    'form.errors.submitFailed': 'पेश गर्न असफल भयो। कृपया पुनः प्रयास गर्नुहोस्।',
    
    'form.success.title': 'विचार सफलतापूर्वक पेश गरियो!',
    'form.success.message': 'योगदानको लागि धन्यवाद। तपाईंको रेकर्डको लागि तपाईंको पेशकश डाउनलोड गर्नुहोस्:',
    'form.success.downloadJson': 'JSON डाउनलोड गर्नुहोस्',
    'form.success.downloadCsv': 'CSV डाउनलोड गर्नुहोस्',
    'form.success.submitAnother': 'अर्को विचार पेश गर्नुहोस्',
    
    'faq.title': 'बारम्बार सोधिने प्रश्नहरू',
    'faq.q1': 'विश्लेषणको लागि विचारहरू कसरी चयन गरिन्छ?',
    'faq.a1': 'विचारहरू सार्वजनिक चासो, प्रभाव सम्भावना र उपलब्ध प्रमाणको आधारमा मूल्याङ्कन गरिन्छ। हामी गहिरो विश्लेषणबाट फाइदा हुने विषयहरूलाई प्राथमिकता दिन्छौं।',
    'faq.q2': 'तपाईं सटीकता कसरी सुनिश्चित गर्नुहुन्छ?',
    'faq.a2': 'हामी बहु स्रोत प्रमाणीकरण प्रयोग गर्छौं, सबै दाबीहरू उद्धृत गर्छौं, र समुदायबाट सुधारहरू स्वागत गर्छौं। हाम्रो कार्यविधि पारदर्शी छ र छानबिनको लागि खुला छ।',
    'faq.q3': 'के म गुमनाम रहन सक्छु?',
    'faq.a3': 'हो, तपाईं गुमनाम रूपमा विचारहरू पेश गर्न छनोट गर्न सक्नुहुन्छ। तपाईंको पहिचान साझा वा प्रकाशित गरिने छैन।',
    'faq.q4': 'यो प्लेटफर्म कसरी कोष गरिएको छ?',
    'faq.a4': 'हामी फ्री-टियर सेवाहरू (Vercel, Supabase) मा शून्य लागतमा सञ्चालन गर्छौं, पूर्ण सम्पादकीय स्वतन्त्रता सुनिश्चित गर्दै।',
    'faq.q5': 'म कसरी सामेल हुन सक्छु?',
    'faq.a5': 'विचारहरू पेश गर्नुहोस्, प्रतिक्रिया साझा गर्नुहोस्, र शब्द फैलाउन मद्दत गर्नुहोस्। हामी समुदायद्वारा संचालित प्लेटफर्म निर्माण गर्दैछौं।',
    
    'footer.mission': 'नेपालको सूचित, समावेशी र प्रमाण-आधारित सार्वजनिक बहसको लागि प्लेटफर्म निर्माण।',
    'footer.quickLinks': 'द्रुत लिङ्कहरू',
    'footer.submitIdea': 'विचार पेश गर्नुहोस्',
    'footer.watchVideos': 'भिडियोहरू हेर्नुहोस्',
    'footer.about': 'बारेमा',
    'footer.communityDriven': 'समुदायद्वारा संचालित',
    'footer.zeroCost': 'शून्य लागत',
    'footer.rights': 'सबै अधिकार सुरक्षित।',
  },
}

const LanguageContext = createContext<{
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    const savedLang = localStorage.getItem('bhedatantra-lang') as Language
    if (savedLang && (savedLang === 'en' || savedLang === 'ne')) {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('bhedatantra-lang', lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}