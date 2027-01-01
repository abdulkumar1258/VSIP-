export type Lang = 'en' | 'hi' | 'or'

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  hi: 'हिन्दी',
  or: 'ଓଡ଼ିଆ',
}

export interface Translation {
  appName: string
  tagline: string
  mission: string
  noticePrefix: string
  noticeText: string
  nav: {
    overview: string
    studio3d: string
    vsip: string
    projects: string
    schemes: string
    sectors: string
    governance: string
    analytics: string
    presentation: string
    constitution: string
    blackmatrix: string
    development: string
    programs: string
  }
  assistantBtn: string
  heroCta3d: string
  heroCtaCalc: string
  heroCtaProjects: string
  stats: {
    registeredHh: string
    participatingHh: string
    activeProjects: string
    communityPool: string
  }
  sections: {
    villageSnapshot: string
    announcements: string
    meetings: string
    pendingProposals: string
    quickActions: string
    recentGrievances: string
  }
  rolePreview: string
  footerDisclaimer: string
  founderLabel: string
}

export const TRANSLATIONS: Record<Lang, Translation> = {
  en: {
    appName: 'VSIP Society',
    tagline: 'Village Systematic Investment Plan & Smart Village Platform',
    mission: 'Together We Invest. Together We Develop. Together We Build a Better Future.',
    noticePrefix: 'Independent Concept Preview:',
    noticeText:
      'Proposed community-development platform — not a government app. Sample baseline figures are illustrative until verified by a village survey.',
    nav: {
      overview: 'Overview',
      studio3d: '3D Plan',
      vsip: 'VSIP Finance',
      projects: 'Projects',
      schemes: 'Schemes',
      sectors: 'Sectors',
      governance: 'Governance',
      analytics: 'Analytics',
      presentation: 'Theme Board',
      constitution: 'Village Parliament',
      blackmatrix: 'Black Matrix',
      development: 'Dev Plan',
      programs: 'People & Programs',
    },
    assistantBtn: 'Assistant',
    heroCta3d: 'Open 3D Village Plan',
    heroCtaCalc: 'VSIP Calculator',
    heroCtaProjects: 'View Projects',
    stats: {
      registeredHh: 'Registered Households',
      participatingHh: 'Participating (Voluntary)',
      activeProjects: 'Development Projects',
      communityPool: 'Recorded Contributions',
    },
    sections: {
      villageSnapshot: 'Village Baseline & Service Indicators',
      announcements: 'Recent Announcements',
      meetings: 'Upcoming Public Meetings & Gram Sabha',
      pendingProposals: 'Pending Proposals',
      quickActions: 'Quick Access',
      recentGrievances: 'Open Grievances & Field Updates',
    },
    rolePreview: 'Role Preview',
    footerDisclaimer:
      'VSIP Society is a proposed independent community-development platform. It is not affiliated with any government department or endorsed by any listed company. Always verify eligibility on official government portals and seek legal review before pooling community funds.',
    founderLabel: 'Founder & Project Concept: Ajit Kumar Kabasi',
  },
  hi: {
    appName: 'VSIP सोसाइटी',
    tagline: 'ग्राम व्यवस्थित निवेश योजना एवं आधुनिक स्मार्ट गाँव मंच',
    mission: 'हम मिलकर निवेश करें। मिलकर विकास करें। मिलकर बेहतर भविष्य बनाएं।',
    noticePrefix: 'स्वतंत्र प्रस्ताव पूर्वावलोकन:',
    noticeText:
      'यह एक प्रस्तावित सामुदायिक विकास मंच है — सरकारी ऐप नहीं है। गाँव सर्वेक्षण द्वारा सत्यापित होने तक आँकड़े केवल उदाहरणात्मक हैं।',
    nav: {
      overview: 'मुख्य पृष्ठ',
      studio3d: '3D नक्शा',
      vsip: 'VSIP वित्त',
      projects: 'परियोजनाएँ',
      schemes: 'योजनाएँ',
      sectors: 'क्षेत्र',
      governance: 'शासन व संविधान',
      analytics: 'विश्लेषण',
      presentation: 'थीम बोर्ड',
      constitution: 'ग्राम संसद',
      blackmatrix: 'ब्लैक मैट्रिक्स',
      development: 'विकास योजना',
      programs: 'जन व कार्यक्रम',
    },
    assistantBtn: 'सहायक',
    heroCta3d: '3D ग्राम नक्शा खोलें',
    heroCtaCalc: 'VSIP कैलकुलेटर',
    heroCtaProjects: 'परियोजनाएँ देखें',
    stats: {
      registeredHh: 'पंजीकृत परिवार',
      participatingHh: 'स्वैच्छिक सहभागी परिवार',
      activeProjects: 'विकास परियोजनाएँ',
      communityPool: 'दर्ज योगदान राशि',
    },
    sections: {
      villageSnapshot: 'ग्राम आधारभूत स्थिति एवं सेवा संकेतक',
      announcements: 'ताज़ा घोषणाएँ',
      meetings: 'आगामी बैठकें एवं ग्राम सभा',
      pendingProposals: 'विचाराधीन प्रस्ताव',
      quickActions: 'त्वरित पहुँच',
      recentGrievances: 'शिकायतें और फील्ड अपडेट',
    },
    rolePreview: 'भूमिका पूर्वावलोकन',
    footerDisclaimer:
      'VSIP सोसाइटी एक प्रस्तावित स्वतंत्र सामुदायिक विकास मंच है। यह किसी सरकारी विभाग या निजी कंपनी से संबद्ध नहीं है। योजनाओं की पात्रता आधिकारिक पोर्टल पर जांचें और सामूहिक निधि से पहले कानूनी सलाह लें।',
    founderLabel: 'संस्थापक एवं परियोजना विचार: अजीत कुमार कबासी',
  },
  or: {
    appName: 'VSIP ସୋସାଇଟି',
    tagline: 'ଗ୍ରାମ ବ୍ୟବସ୍ଥିତ ନିବେଶ ଯୋଜନା ଓ ଆଧୁନିକ ସ୍ମାର୍ଟ ଗ୍ରାମ ମଞ୍ଚ',
    mission: 'ଆମେ ମିଶି ନିବେଶ କରିବା। ମିଶି ବିକାଶ କରିବା। ମିଶି ଉତ୍ତମ ଭବିଷ୍ୟତ ଗଢ଼ିବା।',
    noticePrefix: 'ସ୍ୱାଧୀନ ପ୍ରସ୍ତାବ ପୂର୍ବାବଲୋକନ:',
    noticeText:
      'ଏହା ଏକ ପ୍ରସ୍ତାବିତ ସାମୁଦାୟିକ ବିକାଶ ମଞ୍ଚ — ସରକାରୀ ଆପ୍ ନୁହେଁ। ଗ୍ରାମ ସର୍ବେକ୍ଷଣ ଦ୍ୱାରା ଯାଞ୍ଚ ନହେବା ପର୍ଯ୍ୟନ୍ତ ତଥ୍ୟଗୁଡ଼ିକ ଉଦାହରଣମୂଳକ।',
    nav: {
      overview: 'ମୁଖ୍ୟ ପୃଷ୍ଠା',
      studio3d: '3D ନକ୍ସା',
      vsip: 'VSIP ଅର୍ଥ',
      projects: 'ପ୍ରକଳ୍ପ',
      schemes: 'ଯୋଜନା',
      sectors: 'କ୍ଷେତ୍ର',
      governance: 'ଶାସନ ଓ ସମ୍ବିଧାନ',
      analytics: 'ବିଶ୍ଳେଷଣ',
      presentation: 'ଥିମ୍ ବୋର୍ଡ',
      constitution: 'ଗ୍ରାମ ସଂସଦ',
      blackmatrix: 'ବ୍ଲାକ୍ ମ୍ୟାଟ୍ରିକ୍ସ',
      development: 'ବିକାଶ ଯୋଜନା',
      programs: 'ଲୋକ ଓ କାର୍ଯ୍ୟକ୍ରମ',
    },
    assistantBtn: 'ସହାୟକ',
    heroCta3d: '3D ଗ୍ରାମ ନକ୍ସା ଖୋଲନ୍ତୁ',
    heroCtaCalc: 'VSIP କ୍ୟାଲକୁଲେଟର',
    heroCtaProjects: 'ପ୍ରକଳ୍ପ ଦେଖନ୍ତୁ',
    stats: {
      registeredHh: 'ପଞ୍ଜୀକୃତ ପରିବାର',
      participatingHh: 'ସ୍ୱେଚ୍ଛାକୃତ ଅଂଶଗ୍ରହଣ',
      activeProjects: 'ବିକାଶ ପ୍ରକଳ୍ପ',
      communityPool: 'ରେକର୍ଡ ଯୋଗଦାନ',
    },
    sections: {
      villageSnapshot: 'ଗ୍ରାମ ମୂଳ ସ୍ଥିତି ଓ ସେବା ସୂଚକାଙ୍କ',
      announcements: 'ସଦ୍ୟ ଘୋଷଣା',
      meetings: 'ଆଗାମୀ ବୈଠକ ଓ ଗ୍ରାମ ସଭା',
      pendingProposals: 'ବିଚାରାଧୀନ ପ୍ରସ୍ତାବ',
      quickActions: 'ତ୍ୱରିତ ପ୍ରବେଶ',
      recentGrievances: 'ଅଭିଯୋଗ ଓ କ୍ଷେତ୍ର ଅପଡେଟ',
    },
    rolePreview: 'ଭୂମିକା ପୂର୍ବାବଲୋକନ',
    footerDisclaimer:
      'VSIP ସୋସାଇଟି ଏକ ପ୍ରସ୍ତାବିତ ସ୍ୱାଧୀନ ସାମୁଦାୟିକ ବିକାଶ ମଞ୍ଚ। ଏହା କୌଣସି ସରକାରୀ ବିଭାଗ କିମ୍ବା କମ୍ପାନୀ ସହ ଜଡ଼ିତ ନୁହେଁ। ଯେକୌଣସି ସାମୁଦାୟିକ ପାଣ୍ଠି ପୂର୍ବରୁ ଆଇନଗତ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
    founderLabel: 'ପ୍ରତିଷ୍ଠାତା ଓ ପ୍ରକଳ୍ପ ଧାରଣା: ଅଜିତ କୁମାର କବାସୀ',
  },
}
