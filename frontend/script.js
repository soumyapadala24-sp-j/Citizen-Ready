// =====================================================
// CITIZEN READY
// FINAL FRONTEND LOGIC
//
// IMPORTANT:
// Home page ALWAYS starts in English.
//
// Selected workflow language is applied only after
// the user intentionally selects a language.
// =====================================================

const API_URL = "http://localhost:5001/api/services";


// =====================================================
// CURRENT WORKFLOW STATE
// =====================================================

// IMPORTANT:
// DO NOT load citizenReadyLanguage here.
// Home page must always start in English.
let currentLanguage = "English";

let currentMode =
    localStorage.getItem("citizenReadyMode") || "manual";

let selectedSector = "";

let allServices = [];


// =====================================================
// PAGES
// =====================================================

const welcomePage =
    document.getElementById("welcomePage");

const languagePage =
    document.getElementById("languagePage");

const modePage =
    document.getElementById("modePage");

const sectorsPage =
    document.getElementById("sectorsPage");

const servicesPage =
    document.getElementById("servicesPage");


// =====================================================
// WELCOME
// =====================================================

const getStartedBtn =
    document.getElementById("getStartedBtn");

const welcomeSearchInput =
    document.getElementById("welcomeSearchInput");

const welcomeSearchBtn =
    document.getElementById("welcomeSearchBtn");

const welcomeVoiceBtn =
    document.getElementById("welcomeVoiceBtn");

const searchMessage =
    document.getElementById("searchMessage");


// =====================================================
// LANGUAGE
// =====================================================

const languageButtons =
    document.querySelectorAll(".language-btn");

const languageSwitcher =
    document.getElementById("languageSwitcher");

const servicesLanguageSwitcher =
    document.getElementById(
        "servicesLanguageSwitcher"
    );


// =====================================================
// MODE
// =====================================================

const voiceModeBtn =
    document.getElementById("voiceModeBtn");

const manualModeBtn =
    document.getElementById("manualModeBtn");


// =====================================================
// SECTORS
// =====================================================

const sectorCards =
    document.querySelectorAll(".sector-card");

const backToModeFromSectors =
    document.getElementById(
        "backToModeFromSectors"
    );

const sectorVoiceGuideBtn =
    document.getElementById(
        "sectorVoiceGuideBtn"
    );

const sectorManualBtn =
    document.getElementById(
        "sectorManualBtn"
    );


// =====================================================
// SERVICES
// =====================================================

const servicesGrid =
    document.getElementById("servicesGrid");

const serviceLoading =
    document.getElementById("serviceLoading");

const noServices =
    document.getElementById("noServices");

const serviceSearchInput =
    document.getElementById(
        "serviceSearchInput"
    );

const serviceVoiceBtn =
    document.getElementById("serviceVoiceBtn");

const backToSectorsBtn =
    document.getElementById(
        "backToSectorsBtn"
    );

const sectorTitle =
    document.getElementById("sectorTitle");

const sectorDescription =
    document.getElementById(
        "sectorDescription"
    );

const servicesVoiceGuideBtn =
    document.getElementById(
        "servicesVoiceGuideBtn"
    );

const servicesManualBtn =
    document.getElementById(
        "servicesManualBtn"
    );


// =====================================================
// UI TRANSLATIONS
// =====================================================

const translations = {

    English: {

        welcomeSubtitle:
            "Prepare Before You Go.",

        welcomeDescription:
            "Your smart digital assistant for government services, certificates and applications.",

        welcomeDescription2:
            "Know the required documents, office timings, fees, processing time and complete process before visiting the office.",

        searchPlaceholder:
            "Search for a service...",

        readyTitle:
            "Ready to Get Started?",

        readyDescription:
            "Let Citizen Ready guide you step-by-step.",

        getStarted:
            "Get Started",

        voiceAvailable:
            "🎤 Voice assistance available",

        documents:
            "Documents",

        fees:
            "Fees",

        officeDetails:
            "Office Details",

        voiceAssistant:
            "Voice Assistant",

        footerText:
            "Smart • Simple • Accessible • Citizen Friendly",

        selectLanguage:
            "Select Your Language",

        languageDescription:
            "Choose the language you are comfortable speaking.",

        continueQuestion:
            "How would you like to continue?",

        continueDescription:
            "You can use your voice or operate everything manually.",

        voiceDescription:
            "Speak naturally and let Citizen Ready guide you step-by-step.",

        manualMode:
            "Manual Mode",

        manualDescription:
            "Use buttons, menus and forms to complete everything yourself.",

        continueVoice:
            "Continue with Voice →",

        continueManual:
            "Continue Manually →",

        switchNote:
            "🔄 You can switch between Voice and Manual anytime.",

        chooseSector:
            "Choose a Sector",

        sectorDescription:
            "Select the sector related to the service you need.",

        governmentCertificates:
            "Government & Certificates",

        governmentCertificatesDesc:
            "Income and other government certificate services.",

        transportRto:
            "Transport & RTO",

        transportDesc:
            "Driving license and transport-related services.",

        bankingFinance:
            "Banking & Finance",

        bankingDesc:
            "Bank account and financial services.",

        birthFamily:
            "Birth & Family",

        birthFamilyDesc:
            "Birth certificate and family-related services.",

        exploreServices:
            "Explore Services →",

        back:
            "Back",

        voiceGuide:
            "Voice Guide",

        manualAccess:
            "Manual",

        citizenServices:
            "Citizen Services",

        serviceSearchPlaceholder:
            "Search services...",

        sectors:
            "Sectors",

        availableServices:
            "Available Services",

        selectService:
            "Select a service to continue.",

        viewDetails:
            "View Details →",

        noServices:
            "No services found.",

        loading:
            "Loading services...",

        office:
            "Office",

        fee:
            "Fee",

        processing:
            "Processing",

        timing:
            "Timing"

    },


    Telugu: {

        welcomeSubtitle:
            "వెళ్లే ముందు సిద్ధంగా ఉండండి.",

        welcomeDescription:
            "ప్రభుత్వ సేవలు, ధృవపత్రాలు మరియు దరఖాస్తుల కోసం మీ స్మార్ట్ డిజిటల్ సహాయకుడు.",

        welcomeDescription2:
            "కార్యాలయానికి వెళ్లే ముందు అవసరమైన పత్రాలు, సమయాలు, ఫీజులు మరియు పూర్తి ప్రక్రియను తెలుసుకోండి.",

        searchPlaceholder:
            "సేవను వెతకండి...",

        readyTitle:
            "ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?",

        readyDescription:
            "Citizen Ready మీకు దశలవారీగా సహాయం చేస్తుంది.",

        getStarted:
            "ప్రారంభించండి",

        voiceAvailable:
            "🎤 వాయిస్ సహాయం అందుబాటులో ఉంది",

        documents:
            "పత్రాలు",

        fees:
            "ఫీజులు",

        officeDetails:
            "కార్యాలయ వివరాలు",

        voiceAssistant:
            "వాయిస్ అసిస్టెంట్",

        footerText:
            "స్మార్ట్ • సులభం • అందరికీ అందుబాటు",

        selectLanguage:
            "మీ భాషను ఎంచుకోండి",

        languageDescription:
            "మీకు సౌకర్యంగా ఉన్న భాషను ఎంచుకోండి.",

        continueQuestion:
            "మీరు ఎలా కొనసాగాలనుకుంటున్నారు?",

        continueDescription:
            "మీరు వాయిస్ ద్వారా లేదా మాన్యువల్‌గా కొనసాగవచ్చు.",

        voiceDescription:
            "సహజంగా మాట్లాడండి. Citizen Ready మీకు దశలవారీగా మార్గనిర్దేశం చేస్తుంది.",

        manualMode:
            "మాన్యువల్ మోడ్",

        manualDescription:
            "బటన్లు, మెనూలు మరియు ఫారమ్‌లను ఉపయోగించి కొనసాగండి.",

        continueVoice:
            "వాయిస్‌తో కొనసాగండి →",

        continueManual:
            "మాన్యువల్‌గా కొనసాగండి →",

        switchNote:
            "🔄 మీరు ఎప్పుడైనా వాయిస్ మరియు మాన్యువల్ మధ్య మార్చుకోవచ్చు.",

        chooseSector:
            "సేవా విభాగాన్ని ఎంచుకోండి",

        sectorDescription:
            "మీకు కావలసిన సేవకు సంబంధించిన విభాగాన్ని ఎంచుకోండి.",

        governmentCertificates:
            "ప్రభుత్వం & ధృవపత్రాలు",

        governmentCertificatesDesc:
            "ఆదాయ మరియు ఇతర ప్రభుత్వ ధృవపత్రాల సేవలు.",

        transportRto:
            "రవాణా & RTO",

        transportDesc:
            "డ్రైవింగ్ లైసెన్స్ మరియు రవాణా సేవలు.",

        bankingFinance:
            "బ్యాంకింగ్ & ఆర్థిక సేవలు",

        bankingDesc:
            "బ్యాంక్ ఖాతా మరియు ఆర్థిక సేవలు.",

        birthFamily:
            "జననం & కుటుంబం",

        birthFamilyDesc:
            "జనన ధృవపత్రం మరియు కుటుంబ సంబంధిత సేవలు.",

        exploreServices:
            "సేవలను చూడండి →",

        back:
            "వెనుకకు",

        voiceGuide:
            "వాయిస్ గైడ్",

        manualAccess:
            "మాన్యువల్",

        citizenServices:
            "పౌర సేవలు",

        serviceSearchPlaceholder:
            "సేవలను వెతకండి...",

        sectors:
            "విభాగాలు",

        availableServices:
            "అందుబాటులో ఉన్న సేవలు",

        selectService:
            "కొనసాగించడానికి ఒక సేవను ఎంచుకోండి.",

        viewDetails:
            "వివరాలు చూడండి →",

        noServices:
            "సేవలు కనబడలేదు.",

        loading:
            "సేవలను లోడ్ చేస్తున్నాము...",

        office:
            "కార్యాలయం",

        fee:
            "ఫీజు",

        processing:
            "ప్రాసెసింగ్",

        timing:
            "సమయం"

    },


    Hindi: {

        welcomeSubtitle:
            "जाने से पहले तैयार रहें।",

        welcomeDescription:
            "सरकारी सेवाओं, प्रमाणपत्रों और आवेदनों के लिए आपका स्मार्ट डिजिटल सहायक।",

        welcomeDescription2:
            "कार्यालय जाने से पहले आवश्यक दस्तावेज़, समय, शुल्क और पूरी प्रक्रिया जानें।",

        searchPlaceholder:
            "सेवा खोजें...",

        readyTitle:
            "शुरू करने के लिए तैयार हैं?",

        readyDescription:
            "Citizen Ready आपको चरण-दर-चरण मार्गदर्शन देगा।",

        getStarted:
            "शुरू करें",

        voiceAvailable:
            "🎤 वॉइस सहायता उपलब्ध है",

        documents:
            "दस्तावेज़",

        fees:
            "शुल्क",

        officeDetails:
            "कार्यालय विवरण",

        voiceAssistant:
            "वॉइस असिस्टेंट",

        footerText:
            "स्मार्ट • सरल • सुलभ • नागरिकों के लिए उपयोगी",

        selectLanguage:
            "अपनी भाषा चुनें",

        languageDescription:
            "अपनी सुविधाजनक भाषा चुनें।",

        continueQuestion:
            "आप कैसे जारी रखना चाहते हैं?",

        continueDescription:
            "आप वॉइस या मैन्युअल तरीके से जारी रख सकते हैं।",

        voiceDescription:
            "स्वाभाविक रूप से बोलें और Citizen Ready आपको चरण-दर-चरण मार्गदर्शन देगा।",

        manualMode:
            "मैन्युअल मोड",

        manualDescription:
            "बटन, मेनू और फ़ॉर्म का उपयोग करके आगे बढ़ें।",

        continueVoice:
            "वॉइस से जारी रखें →",

        continueManual:
            "मैन्युअल रूप से जारी रखें →",

        switchNote:
            "🔄 आप कभी भी वॉइस और मैन्युअल के बीच बदल सकते हैं।",

        chooseSector:
            "सेवा क्षेत्र चुनें",

        sectorDescription:
            "अपनी आवश्यक सेवा से संबंधित क्षेत्र चुनें।",

        governmentCertificates:
            "सरकार और प्रमाणपत्र",

        governmentCertificatesDesc:
            "आय और अन्य सरकारी प्रमाणपत्र सेवाएँ।",

        transportRto:
            "परिवहन और RTO",

        transportDesc:
            "ड्राइविंग लाइसेंस और परिवहन सेवाएँ।",

        bankingFinance:
            "बैंकिंग और वित्त",

        bankingDesc:
            "बैंक खाता और वित्तीय सेवाएँ।",

        birthFamily:
            "जन्म और परिवार",

        birthFamilyDesc:
            "जन्म प्रमाणपत्र और परिवार संबंधी सेवाएँ।",

        exploreServices:
            "सेवाएँ देखें →",

        back:
            "वापस",

        voiceGuide:
            "वॉइस गाइड",

        manualAccess:
            "मैन्युअल",

        citizenServices:
            "नागरिक सेवाएँ",

        serviceSearchPlaceholder:
            "सेवाएँ खोजें...",

        sectors:
            "सेक्टर",

        availableServices:
            "उपलब्ध सेवाएँ",

        selectService:
            "जारी रखने के लिए एक सेवा चुनें।",

        viewDetails:
            "विवरण देखें →",

        noServices:
            "कोई सेवा नहीं मिली।",

        loading:
            "सेवाएँ लोड हो रही हैं...",

        office:
            "कार्यालय",

        fee:
            "शुल्क",

        processing:
            "प्रक्रिया",

        timing:
            "समय"

    },


    Tamil: {

        welcomeSubtitle:
            "செல்வதற்கு முன் தயாராகுங்கள்.",

        welcomeDescription:
            "அரசு சேவைகள், சான்றிதழ்கள் மற்றும் விண்ணப்பங்களுக்கான உங்கள் ஸ்மார்ட் டிஜிட்டல் உதவியாளர்.",

        welcomeDescription2:
            "அலுவலகத்திற்கு செல்லும் முன் தேவையான ஆவணங்கள், நேரம், கட்டணம் மற்றும் முழு செயல்முறையை அறிந்து கொள்ளுங்கள்.",

        searchPlaceholder:
            "சேவையைத் தேடுங்கள்...",

        readyTitle:
            "தொடங்க தயாரா?",

        readyDescription:
            "Citizen Ready உங்களுக்கு படிப்படியாக வழிகாட்டும்.",

        getStarted:
            "தொடங்குங்கள்",

        voiceAvailable:
            "🎤 குரல் உதவி கிடைக்கிறது",

        documents:
            "ஆவணங்கள்",

        fees:
            "கட்டணம்",

        officeDetails:
            "அலுவலக விவரங்கள்",

        voiceAssistant:
            "குரல் உதவியாளர்",

        footerText:
            "ஸ்மார்ட் • எளிமை • அனைவருக்கும் அணுகல்",

        selectLanguage:
            "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",

        languageDescription:
            "உங்களுக்கு வசதியான மொழியைத் தேர்ந்தெடுக்கவும்.",

        continueQuestion:
            "எப்படி தொடர விரும்புகிறீர்கள்?",

        continueDescription:
            "குரல் அல்லது கைமுறையாக தொடரலாம்.",

        voiceDescription:
            "இயல்பாக பேசுங்கள். Citizen Ready படிப்படியாக வழிகாட்டும்.",

        manualMode:
            "கைமுறை முறை",

        manualDescription:
            "பொத்தான்கள், மெனுக்கள் மற்றும் படிவங்களைப் பயன்படுத்தி தொடருங்கள்.",

        continueVoice:
            "குரலுடன் தொடருங்கள் →",

        continueManual:
            "கைமுறையாக தொடருங்கள் →",

        switchNote:
            "🔄 எப்போது வேண்டுமானாலும் குரல் மற்றும் கைமுறைக்கு மாறலாம்.",

        chooseSector:
            "சேவைப் பிரிவைத் தேர்ந்தெடுக்கவும்",

        sectorDescription:
            "உங்களுக்கு தேவையான சேவையுடன் தொடர்புடைய பிரிவைத் தேர்ந்தெடுக்கவும்.",

        governmentCertificates:
            "அரசு மற்றும் சான்றிதழ்கள்",

        governmentCertificatesDesc:
            "வருமானம் மற்றும் பிற அரசு சான்றிதழ் சேவைகள்.",

        transportRto:
            "போக்குவரத்து மற்றும் RTO",

        transportDesc:
            "ஓட்டுநர் உரிமம் மற்றும் போக்குவரத்து சேவைகள்.",

        bankingFinance:
            "வங்கி மற்றும் நிதி",

        bankingDesc:
            "வங்கி கணக்கு மற்றும் நிதி சேவைகள்.",

        birthFamily:
            "பிறப்பு மற்றும் குடும்பம்",

        birthFamilyDesc:
            "பிறப்பு சான்றிதழ் மற்றும் குடும்ப சேவைகள்.",

        exploreServices:
            "சேவைகளைப் பார்க்கவும் →",

        back:
            "பின்செல்",

        voiceGuide:
            "குரல் வழிகாட்டி",

        manualAccess:
            "கைமுறை",

        citizenServices:
            "குடிமக்கள் சேவைகள்",

        serviceSearchPlaceholder:
            "சேவைகளைத் தேடுங்கள்...",

        sectors:
            "பிரிவுகள்",

        availableServices:
            "கிடைக்கும் சேவைகள்",

        selectService:
            "தொடர ஒரு சேவையைத் தேர்ந்தெடுக்கவும்.",

        viewDetails:
            "விவரங்களைக் காண்க →",

        noServices:
            "சேவைகள் கிடைக்கவில்லை.",

        loading:
            "சேவைகள் ஏற்றப்படுகின்றன...",

        office:
            "அலுவலகம்",

        fee:
            "கட்டணம்",

        processing:
            "செயலாக்கம்",

        timing:
            "நேரம்"

    }

};


// =====================================================
// SERVICE TRANSLATIONS
// =====================================================

const serviceTranslations = {

    Telugu: {

        "Income Certificate": {

            service:
                "ఆదాయ ధృవీకరణ పత్రం",

            office:
                "మీ సేవా",

            fee:
                "₹35",

            timing:
                "ఉదయం 10 - సాయంత్రం 5",

            processingDays:
                "7 రోజులు",

            documents: [
                "ఆధార్ కార్డు",
                "రేషన్ కార్డు",
                "ఆదాయ రుజువు"
            ],

            steps: [
                "అవసరమైన పత్రాలను సిద్ధం చేయండి",
                "సేవా కేంద్రాన్ని సందర్శించండి",
                "దరఖాస్తు ఫారమ్‌ను పూరించండి",
                "పత్రాలను సమర్పించండి",
                "దరఖాస్తును ట్రాక్ చేయండి"
            ],

            mistakes: [
                "అవసరమైన పత్రాలు లేకపోవడం",
                "తప్పు సమాచారం నమోదు చేయడం",
                "అసలు పత్రాలు తీసుకురాకపోవడం"
            ]

        },


        "Driving License": {

            service:
                "డ్రైవింగ్ లైసెన్స్",

            office:
                "RTO",

            fee:
                "₹500",

            timing:
                "ఉదయం 10 - సాయంత్రం 5",

            processingDays:
                "15 రోజులు",

            documents: [
                "ఆధార్ కార్డు",
                "లెర్నర్ లైసెన్స్",
                "పాస్‌పోర్ట్ ఫోటో"
            ],

            steps: [
                "అవసరమైన పత్రాలను సిద్ధం చేయండి",
                "సేవ కోసం దరఖాస్తు చేయండి",
                "పత్రాలను సమర్పించండి",
                "అవసరమైన పరీక్షకు హాజరవండి",
                "దరఖాస్తును ట్రాక్ చేయండి"
            ],

            mistakes: [
                "పత్రాలు లేకపోవడం",
                "వ్యక్తిగత వివరాలు తప్పుగా ఉండటం",
                "అసలు పత్రాలు తీసుకురాకపోవడం"
            ]

        },


        "Open Bank Account": {

            service:
                "బ్యాంక్ ఖాతా తెరవడం",

            office:
                "బ్యాంక్",

            fee:
                "ఉచితం",

            timing:
                "ఉదయం 10 - సాయంత్రం 4",

            processingDays:
                "అదే రోజు",

            documents: [
                "ఆధార్ కార్డు",
                "PAN కార్డు",
                "పాస్‌పోర్ట్ ఫోటో"
            ],

            steps: [
                "బ్యాంక్ ఖాతా రకాన్ని ఎంచుకోండి",
                "అవసరమైన పత్రాలను తీసుకెళ్లండి",
                "ఖాతా తెరవడానికి ఫారమ్‌ను పూరించండి",
                "పత్రాలను సమర్పించండి",
                "ధృవీకరణ పూర్తి చేయండి"
            ],

            mistakes: [
                "వ్యక్తిగత సమాచారం తప్పుగా ఉండటం",
                "PAN లేదా ఆధార్ లేకపోవడం",
                "సంతకం తప్పుగా ఉండటం"
            ]

        },


        "Birth Certificate": {

            service:
                "జనన ధృవీకరణ పత్రం",

            office:
                "మునిసిపాలిటీ",

            fee:
                "₹50",

            timing:
                "ఉదయం 10 - సాయంత్రం 5",

            processingDays:
                "10 రోజులు",

            documents: [
                "ఆసుపత్రి ధృవీకరణ పత్రం",
                "తల్లిదండ్రుల ఆధార్",
                "దరఖాస్తు ఫారమ్"
            ],

            steps: [
                "ఆసుపత్రి రికార్డులను సిద్ధం చేయండి",
                "దరఖాస్తు ఫారమ్‌ను పూరించండి",
                "అవసరమైన పత్రాలను సమర్పించండి",
                "ధృవీకరణ పూర్తి చేయండి",
                "ధృవీకరణ పత్రాన్ని తీసుకోండి"
            ],

            mistakes: [
                "పేరు లేదా పుట్టిన తేదీ తప్పుగా ఉండటం",
                "ఆసుపత్రి రికార్డులు లేకపోవడం",
                "తల్లిదండ్రుల పత్రాలు లేకపోవడం"
            ]

        }

    },


    Hindi: {

        "Income Certificate": {

            service:
                "आय प्रमाण पत्र",

            office:
                "मीसेवा",

            fee:
                "₹35",

            timing:
                "सुबह 10 - शाम 5",

            processingDays:
                "7 दिन",

            documents: [
                "आधार कार्ड",
                "राशन कार्ड",
                "आय प्रमाण"
            ],

            steps: [
                "आवश्यक दस्तावेज़ तैयार करें",
                "सेवा केंद्र जाएँ",
                "आवेदन फॉर्म भरें",
                "दस्तावेज़ जमा करें",
                "आवेदन को ट्रैक करें"
            ],

            mistakes: [
                "आवश्यक दस्तावेज़ न होना",
                "गलत जानकारी दर्ज करना",
                "मूल दस्तावेज़ न लाना"
            ]

        },


        "Driving License": {

            service:
                "ड्राइविंग लाइसेंस",

            office:
                "RTO",

            fee:
                "₹500",

            timing:
                "सुबह 10 - शाम 5",

            processingDays:
                "15 दिन",

            documents: [
                "आधार कार्ड",
                "लर्नर लाइसेंस",
                "पासपोर्ट फोटो"
            ],

            steps: [
                "आवश्यक दस्तावेज़ तैयार करें",
                "सेवा के लिए आवेदन करें",
                "दस्तावेज़ जमा करें",
                "आवश्यक परीक्षा में भाग लें",
                "आवेदन को ट्रैक करें"
            ],

            mistakes: [
                "दस्तावेज़ न होना",
                "व्यक्तिगत जानकारी गलत होना",
                "मूल दस्तावेज़ न लाना"
            ]

        },


        "Open Bank Account": {

            service:
                "बैंक खाता खोलना",

            office:
                "बैंक",

            fee:
                "निःशुल्क",

            timing:
                "सुबह 10 - शाम 4",

            processingDays:
                "उसी दिन",

            documents: [
                "आधार कार्ड",
                "PAN कार्ड",
                "पासपोर्ट फोटो"
            ],

            steps: [
                "बैंक खाते का प्रकार चुनें",
                "आवश्यक दस्तावेज़ ले जाएँ",
                "खाता खोलने का फॉर्म भरें",
                "दस्तावेज़ जमा करें",
                "सत्यापन पूरा करें"
            ],

            mistakes: [
                "व्यक्तिगत जानकारी गलत होना",
                "PAN या आधार न होना",
                "हस्ताक्षर गलत होना"
            ]

        },


        "Birth Certificate": {

            service:
                "जन्म प्रमाण पत्र",

            office:
                "नगरपालिका",

            fee:
                "₹50",

            timing:
                "सुबह 10 - शाम 5",

            processingDays:
                "10 दिन",

            documents: [
                "अस्पताल प्रमाण पत्र",
                "माता-पिता का आधार",
                "आवेदन फॉर्म"
            ],

            steps: [
                "अस्पताल के रिकॉर्ड तैयार करें",
                "आवेदन फॉर्म भरें",
                "आवश्यक दस्तावेज़ जमा करें",
                "सत्यापन पूरा करें",
                "प्रमाण पत्र प्राप्त करें"
            ],

            mistakes: [
                "नाम या जन्म तिथि गलत होना",
                "अस्पताल रिकॉर्ड न होना",
                "माता-पिता के दस्तावेज़ न होना"
            ]

        }

    },


    Tamil: {

        "Income Certificate": {

            service:
                "வருமானச் சான்றிதழ்",

            office:
                "மீசேவா",

            fee:
                "₹35",

            timing:
                "காலை 10 - மாலை 5",

            processingDays:
                "7 நாட்கள்",

            documents: [
                "ஆதார் அட்டை",
                "ரேஷன் அட்டை",
                "வருமானச் சான்று"
            ],

            steps: [
                "தேவையான ஆவணங்களைத் தயார் செய்யவும்",
                "சேவை மையத்திற்கு செல்லவும்",
                "விண்ணப்பப் படிவத்தை நிரப்பவும்",
                "ஆவணங்களை சமர்ப்பிக்கவும்",
                "விண்ணப்பத்தை கண்காணிக்கவும்"
            ],

            mistakes: [
                "தேவையான ஆவணங்கள் இல்லாதது",
                "தவறான தகவல் உள்ளிடுவது",
                "அசல் ஆவணங்களை கொண்டு வராதது"
            ]

        },


        "Driving License": {

            service:
                "ஓட்டுநர் உரிமம்",

            office:
                "RTO",

            fee:
                "₹500",

            timing:
                "காலை 10 - மாலை 5",

            processingDays:
                "15 நாட்கள்",

            documents: [
                "ஆதார் அட்டை",
                "கற்றுநர் உரிமம்",
                "பாஸ்போர்ட் புகைப்படம்"
            ],

            steps: [
                "தேவையான ஆவணங்களைத் தயார் செய்யவும்",
                "சேவைக்கு விண்ணப்பிக்கவும்",
                "ஆவணங்களை சமர்ப்பிக்கவும்",
                "தேவையான தேர்வில் கலந்து கொள்ளவும்",
                "விண்ணப்பத்தை கண்காணிக்கவும்"
            ],

            mistakes: [
                "ஆவணங்கள் இல்லாதது",
                "தனிப்பட்ட விவரங்கள் தவறாக இருப்பது",
                "அசல் ஆவணங்களை கொண்டு வராதது"
            ]

        },


        "Open Bank Account": {

            service:
                "வங்கி கணக்கு திறத்தல்",

            office:
                "வங்கி",

            fee:
                "இலவசம்",

            timing:
                "காலை 10 - மாலை 4",

            processingDays:
                "அதே நாள்",

            documents: [
                "ஆதார் அட்டை",
                "PAN அட்டை",
                "பாஸ்போர்ட் புகைப்படம்"
            ],

            steps: [
                "வங்கி கணக்கு வகையைத் தேர்ந்தெடுக்கவும்",
                "தேவையான ஆவணங்களை எடுத்துச் செல்லவும்",
                "கணக்கு திறப்பு படிவத்தை நிரப்பவும்",
                "ஆவணங்களை சமர்ப்பிக்கவும்",
                "சரிபார்ப்பை முடிக்கவும்"
            ],

            mistakes: [
                "தனிப்பட்ட தகவல்கள் தவறாக இருப்பது",
                "PAN அல்லது ஆதார் இல்லாதது",
                "கையொப்பம் தவறாக இருப்பது"
            ]

        },


        "Birth Certificate": {

            service:
                "பிறப்பு சான்றிதழ்",

            office:
                "நகராட்சி",

            fee:
                "₹50",

            timing:
                "காலை 10 - மாலை 5",

            processingDays:
                "10 நாட்கள்",

            documents: [
                "மருத்துவமனை சான்றிதழ்",
                "பெற்றோரின் ஆதார்",
                "விண்ணப்பப் படிவம்"
            ],

            steps: [
                "மருத்துவமனை பதிவுகளைத் தயார் செய்யவும்",
                "விண்ணப்பப் படிவத்தை நிரப்பவும்",
                "தேவையான ஆவணங்களை சமர்ப்பிக்கவும்",
                "சரிபார்ப்பை முடிக்கவும்",
                "சான்றிதழை பெறவும்"
            ],

            mistakes: [
                "பெயர் அல்லது பிறந்த தேதி தவறாக இருப்பது",
                "மருத்துவமனை பதிவுகள் இல்லாதது",
                "பெற்றோரின் ஆவணங்கள் இல்லாதது"
            ]

        }

    }

};


// =====================================================
// LOCALIZE A SERVICE
// =====================================================

function localizeService(service) {

    if (!service) {
        return service;
    }

    // English = original backend data
    if (currentLanguage === "English") {

        return {
            ...service,
            documents: [...(service.documents || [])],
            steps: [...(service.steps || [])],
            mistakes: [...(service.mistakes || [])]
        };

    }


    const languageData =
        serviceTranslations[
            currentLanguage
        ];

    if (!languageData) {
        return service;
    }


    const translated =
        languageData[
            service.service
        ];

    if (!translated) {
        return service;
    }


    return {
        ...service,
        ...translated
    };

}


// =====================================================
// APPLY UI LANGUAGE
// =====================================================

function applyLanguage(language) {

    if (!translations[language]) {
        language = "English";
    }

    currentLanguage = language;

    // Save ONLY after user intentionally selected language.
    localStorage.setItem(
        "citizenReadyLanguage",
        language
    );


    const dictionary =
        translations[currentLanguage];


    document
        .querySelectorAll("[data-i18n]")
        .forEach(function (element) {

            const key =
                element.getAttribute(
                    "data-i18n"
                );

            if (
                dictionary[key] !== undefined
            ) {

                element.textContent =
                    dictionary[key];

            }

        });


    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach(function (element) {

            const key =
                element.getAttribute(
                    "data-i18n-placeholder"
                );

            if (
                dictionary[key] !== undefined
            ) {

                element.placeholder =
                    dictionary[key];

            }

        });


    if (languageSwitcher) {

        languageSwitcher.value =
            currentLanguage;

    }


    if (servicesLanguageSwitcher) {

        servicesLanguageSwitcher.value =
            currentLanguage;

    }


    // If services are currently visible,
    // redraw them with translated DATA.
    if (
        servicesPage &&
        servicesPage.classList.contains("active") &&
        selectedSector
    ) {

        updateSectorHeader();

        displaySectorServices();

    }

}


// =====================================================
// SPEAK
// =====================================================

function speak(text) {

    if (
        !("speechSynthesis" in window)
    ) {
        return;
    }


    const codes = {

        English: "en-IN",
        Telugu: "te-IN",
        Hindi: "hi-IN",
        Tamil: "ta-IN"

    };


    window.speechSynthesis.cancel();


    const speech =
        new SpeechSynthesisUtterance(
            text
        );


    speech.lang =
        codes[currentLanguage] ||
        "en-IN";

    speech.rate = 0.9;


    window.speechSynthesis.speak(
        speech
    );

}


// =====================================================
// PAGE NAVIGATION
// =====================================================

function showPage(page) {

    const pages = [
        welcomePage,
        languagePage,
        modePage,
        sectorsPage,
        servicesPage
    ];


    pages.forEach(function (item) {

        if (item) {
            item.classList.remove("active");
        }

    });


    if (page) {
        page.classList.add("active");
    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    if (
        currentMode === "voice"
    ) {

        if (page === sectorsPage) {

            setTimeout(
                function () {

                    speak(
                        getVoiceMessage(
                            "sectors"
                        )
                    );

                },
                400
            );

        }


        if (page === servicesPage) {

            setTimeout(
                function () {

                    speak(
                        getVoiceMessage(
                            "services"
                        )
                    );

                },
                400
            );

        }

    }

}


// =====================================================
// VOICE MESSAGES
// =====================================================

function getVoiceMessage(type) {

    if (type === "sectors") {

        return {

            English:
                "Please choose the service sector you need.",

            Telugu:
                "మీకు కావలసిన సేవా విభాగాన్ని ఎంచుకోండి.",

            Hindi:
                "कृपया अपनी आवश्यक सेवा का क्षेत्र चुनें।",

            Tamil:
                "உங்களுக்கு தேவையான சேவைப் பிரிவைத் தேர்ந்தெடுக்கவும்."

        }[currentLanguage];

    }


    return {

        English:
            "Please choose the service you need.",

        Telugu:
            "దయచేసి మీకు కావలసిన సేవను ఎంచుకోండి.",

        Hindi:
            "कृपया अपनी आवश्यक सेवा चुनें।",

        Tamil:
            "உங்களுக்கு தேவையான சேவையைத் தேர்ந்தெடுக்கவும்."

    }[currentLanguage];

}


// =====================================================
// LOAD SERVICES
// =====================================================

async function loadServices() {

    try {

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "Backend returned " +
                response.status
            );

        }


        const data =
            await response.json();


        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid service data"
            );

        }


        allServices = data;

        return true;

    } catch (error) {

        console.error(
            "Service loading error:",
            error
        );

        allServices = [];

        return false;

    }

}


// =====================================================
// GET STARTED
// =====================================================

if (getStartedBtn) {

    getStartedBtn.addEventListener(
        "click",
        function () {

            // IMPORTANT:
            // Starting this page is ALWAYS English.

            currentLanguage =
                "English";

            showPage(
                languagePage
            );

        }
    );

}


// =====================================================
// LANGUAGE SELECTION
// =====================================================

languageButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const selectedLanguage =
                    button.getAttribute(
                        "data-language"
                    );


                applyLanguage(
                    selectedLanguage
                );


                showPage(
                    modePage
                );

            }
        );

    }
);


// =====================================================
// LANGUAGE SWITCHER
// =====================================================

function setupLanguageSwitcher(
    selector
) {

    if (!selector) {
        return;
    }


    selector.addEventListener(
        "change",
        function () {

            applyLanguage(
                selector.value
            );

        }
    );

}


setupLanguageSwitcher(
    languageSwitcher
);

setupLanguageSwitcher(
    servicesLanguageSwitcher
);


// =====================================================
// VOICE MODE
// =====================================================

if (voiceModeBtn) {

    voiceModeBtn.addEventListener(
        "click",
        async function () {

            currentMode =
                "voice";

            localStorage.setItem(
                "citizenReadyMode",
                "voice"
            );


            // Keep currently selected workflow language.
            // Do NOT read it again from localStorage.

            await loadServices();


            showPage(
                sectorsPage
            );

        }
    );

}


// =====================================================
// MANUAL MODE
// =====================================================

if (manualModeBtn) {

    manualModeBtn.addEventListener(
        "click",
        async function () {

            currentMode =
                "manual";

            localStorage.setItem(
                "citizenReadyMode",
                "manual"
            );


            await loadServices();


            showPage(
                sectorsPage
            );

        }
    );

}


// =====================================================
// SECTOR CLICK
// =====================================================

sectorCards.forEach(
    function (card) {

        card.addEventListener(
            "click",
            async function () {

                selectedSector =
                    card.getAttribute(
                        "data-sector"
                    );


                localStorage.setItem(
                    "citizenReadySector",
                    selectedSector
                );


                showPage(
                    servicesPage
                );


                serviceLoading.style.display =
                    "block";

                serviceLoading.textContent =
                    translations[
                        currentLanguage
                    ].loading;


                noServices.style.display =
                    "none";


                const success =
                    await loadServices();


                serviceLoading.style.display =
                    "none";


                if (!success) {

                    noServices.style.display =
                        "block";

                    noServices.textContent =
                        "Unable to load services.";

                    return;

                }


                updateSectorHeader();

                displaySectorServices();

            }
        );

    }
);


// =====================================================
// SECTOR HEADER
// =====================================================

function updateSectorHeader() {

    const dictionary =
        translations[currentLanguage];


    if (
        selectedSector ===
        "Government & Certificates"
    ) {

        sectorTitle.textContent =
            dictionary.governmentCertificates;

        sectorDescription.textContent =
            dictionary.governmentCertificatesDesc;

    }


    else if (
        selectedSector ===
        "Transport & RTO"
    ) {

        sectorTitle.textContent =
            dictionary.transportRto;

        sectorDescription.textContent =
            dictionary.transportDesc;

    }


    else if (
        selectedSector ===
        "Banking & Finance"
    ) {

        sectorTitle.textContent =
            dictionary.bankingFinance;

        sectorDescription.textContent =
            dictionary.bankingDesc;

    }


    else if (
        selectedSector ===
        "Birth & Family"
    ) {

        sectorTitle.textContent =
            dictionary.birthFamily;

        sectorDescription.textContent =
            dictionary.birthFamilyDesc;

    }

}


// =====================================================
// FILTER SERVICES
// =====================================================

function filterForSector(
    services
) {

    return services.filter(
        function (service) {

            const name =
                (
                    service.service ||
                    ""
                ).toLowerCase();

            const office =
                (
                    service.office ||
                    ""
                ).toLowerCase();


            if (
                selectedSector ===
                "Government & Certificates"
            ) {

                return (
                    name.includes("income") ||
                    name.includes("certificate") ||
                    name.includes("birth") ||
                    office.includes("meeseva") ||
                    office.includes("municipality")
                );

            }


            if (
                selectedSector ===
                "Transport & RTO"
            ) {

                return (
                    name.includes("driving") ||
                    name.includes("license") ||
                    name.includes("licence") ||
                    office.includes("rto")
                );

            }


            if (
                selectedSector ===
                "Banking & Finance"
            ) {

                return (
                    name.includes("bank") ||
                    name.includes("account") ||
                    office.includes("bank")
                );

            }


            if (
                selectedSector ===
                "Birth & Family"
            ) {

                return name.includes("birth");

            }


            return false;

        }
    );

}


// =====================================================
// DISPLAY SECTOR SERVICES
// =====================================================

function displaySectorServices() {

    const filtered =
        filterForSector(
            allServices
        );


    displayServices(
        filtered
    );

}


// =====================================================
// DISPLAY SERVICES
// =====================================================

function displayServices(
    services
) {

    servicesGrid.innerHTML = "";

    noServices.style.display =
        "none";


    if (
        !services ||
        services.length === 0
    ) {

        noServices.style.display =
            "block";

        noServices.textContent =
            translations[
                currentLanguage
            ].noServices;

        return;

    }


    const dictionary =
        translations[
            currentLanguage
        ];


    services.forEach(
        function (rawService) {

            // IMPORTANT:
            // Translate COMPLETE service record.
            const service =
                localizeService(
                    rawService
                );


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "service-card";


            card.innerHTML = `

                <div class="service-icon">
                    ${getServiceIcon(
                        rawService.service
                    )}
                </div>


                <h2>
                    ${service.service}
                </h2>


                <div class="service-details">


                    <div class="service-detail">

                        🏢
                        ${dictionary.office}

                        <strong>
                            ${service.office || "-"}
                        </strong>

                    </div>


                    <div class="service-detail">

                        💰
                        ${dictionary.fee}

                        <strong>
                            ${service.fee || "-"}
                        </strong>

                    </div>


                    <div class="service-detail">

                        ⏱️
                        ${dictionary.processing}

                        <strong>
                            ${service.processingDays || "-"}
                        </strong>

                    </div>


                    <div class="service-detail">

                        🕐
                        ${dictionary.timing}

                        <strong>
                            ${service.timing || "-"}
                        </strong>

                    </div>


                </div>


                <div
                    class="translated-details-preview"
                    style="
                        margin-bottom:20px;
                        padding:15px;
                        background:#f8fafc;
                        border-radius:14px;
                        line-height:1.7;
                        font-size:14px;
                    "
                >

                    <strong>
                        ${dictionary.documents}
                    </strong>

                    <div>
                        ${service.documents.join(", ")}
                    </div>

                </div>


                <button
                    class="select-service-btn"
                    data-service="${rawService.service}"
                >
                    ${dictionary.viewDetails}
                </button>

            `;


            servicesGrid.appendChild(
                card
            );

        }
    );


    document
        .querySelectorAll(
            ".select-service-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const originalName =
                            button.getAttribute(
                                "data-service"
                            );


                        localStorage.setItem(
                            "selectedService",
                            originalName
                        );


                        window.location.href =
                            "service-details.html";

                    }
                );

            }
        );

}


// =====================================================
// SERVICE ICON
// =====================================================

function getServiceIcon(
    serviceName
) {

    const name =
        (
            serviceName ||
            ""
        ).toLowerCase();


    if (name.includes("income")) {
        return "📄";
    }


    if (name.includes("birth")) {
        return "👶";
    }


    if (
        name.includes("driving") ||
        name.includes("license") ||
        name.includes("licence")
    ) {

        return "🚗";

    }


    if (
        name.includes("bank") ||
        name.includes("account")
    ) {

        return "🏦";

    }


    return "📋";

}


// =====================================================
// SERVICE SEARCH
// =====================================================

if (serviceSearchInput) {

    serviceSearchInput.addEventListener(
        "input",
        function () {

            const searchText =
                serviceSearchInput.value
                    .trim()
                    .toLowerCase();


            const sectorServices =
                filterForSector(
                    allServices
                );


            if (!searchText) {

                displayServices(
                    sectorServices
                );

                return;

            }


            const filtered =
                sectorServices.filter(
                    function (service) {

                        const localized =
                            localizeService(
                                service
                            );


                        return (
                            service.service
                                .toLowerCase()
                                .includes(searchText) ||

                            localized.service
                                .toLowerCase()
                                .includes(searchText)
                        );

                    }
                );


            displayServices(
                filtered
            );

        }
    );

}


// =====================================================
// WELCOME SEARCH
// =====================================================

async function searchFromWelcome() {

    const text =
        welcomeSearchInput.value
            .trim()
            .toLowerCase();


    if (!text) {

        searchMessage.textContent =
            "Please enter a service.";

        return;

    }


    if (
        allServices.length === 0
    ) {

        await loadServices();

    }


    const match =
        findService(
            text
        );


    if (!match) {

        searchMessage.textContent =
            "Service not found.";

        return;

    }


    localStorage.setItem(
        "selectedService",
        match.service
    );


    window.location.href =
        "service-details.html";

}


// =====================================================
// FIND SERVICE
// =====================================================

function findService(
    text
) {

    const normalized =
        text.toLowerCase();


    // English/original service names

    let result =
        allServices.find(
            function (service) {

                return (
                    service.service
                        .toLowerCase()
                        .includes(normalized)
                );

            }
        );


    if (result) {
        return result;
    }


    // Search localized names too

    for (
        const language in serviceTranslations
    ) {

        const dictionary =
            serviceTranslations[
                language
            ];


        for (
            const originalName in dictionary
        ) {

            const translated =
                dictionary[
                    originalName
                ];


            if (
                translated.service
                    .toLowerCase()
                    .includes(normalized)
            ) {

                const found =
                    allServices.find(
                        function (service) {

                            return (
                                service.service ===
                                originalName
                            );

                        }
                    );


                if (found) {
                    return found;
                }

            }

        }

    }


    // Common spoken keywords

    const keywords = {

        income:
            "Income Certificate",

        birth:
            "Birth Certificate",

        driving:
            "Driving License",

        license:
            "Driving License",

        licence:
            "Driving License",

        bank:
            "Open Bank Account",

        account:
            "Open Bank Account"

    };


    for (
        const keyword in keywords
    ) {

        if (
            normalized.includes(keyword)
        ) {

            return allServices.find(
                function (service) {

                    return (
                        service.service ===
                        keywords[keyword]
                    );

                }
            );

        }

    }


    return null;

}


// =====================================================
// WELCOME SEARCH
// =====================================================

if (welcomeSearchBtn) {

    welcomeSearchBtn.addEventListener(
        "click",
        searchFromWelcome
    );

}


if (welcomeSearchInput) {

    welcomeSearchInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter"
            ) {

                searchFromWelcome();

            }

        }
    );

}


// =====================================================
// VOICE SEARCH
// =====================================================

function startVoiceSearch(
    inputElement,
    messageElement
) {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        if (messageElement) {

            messageElement.textContent =
                "Voice recognition is not supported.";

        }

        return;

    }


    const recognition =
        new SpeechRecognition();


    const codes = {

        English: "en-IN",

        Telugu: "te-IN",

        Hindi: "hi-IN",

        Tamil: "ta-IN"

    };


    recognition.lang =
        codes[currentLanguage] ||
        "en-IN";


    recognition.interimResults =
        false;

    recognition.maxAlternatives =
        1;


    if (messageElement) {

        messageElement.textContent =
            translations[
                currentLanguage
            ].loading;

    }


    recognition.start();


    recognition.onresult =
        async function (event) {

            const spokenText =
                event.results[0][0]
                    .transcript;


            inputElement.value =
                spokenText;


            if (
                allServices.length === 0
            ) {

                await loadServices();

            }


            const match =
                findService(
                    spokenText
                );


            if (match) {

                localStorage.setItem(
                    "selectedService",
                    match.service
                );


                window.location.href =
                    "service-details.html";

            }

            else if (messageElement) {

                messageElement.textContent =
                    translations[
                        currentLanguage
                    ].noServices;

            }

        };


    recognition.onerror =
        function () {

            if (messageElement) {

                messageElement.textContent =
                    "🎤 Voice input could not be understood.";

            }

        };

}


// =====================================================
// WELCOME VOICE
// =====================================================

if (welcomeVoiceBtn) {

    welcomeVoiceBtn.addEventListener(
        "click",
        async function () {

            if (
                allServices.length === 0
            ) {

                await loadServices();

            }


            startVoiceSearch(
                welcomeSearchInput,
                searchMessage
            );

        }
    );

}


// =====================================================
// SERVICE VOICE
// =====================================================

if (serviceVoiceBtn) {

    serviceVoiceBtn.addEventListener(
        "click",
        function () {

            startVoiceSearch(
                serviceSearchInput,
                null
            );

        }
    );

}


// =====================================================
// VOICE GUIDE
// =====================================================

if (sectorVoiceGuideBtn) {

    sectorVoiceGuideBtn.addEventListener(
        "click",
        function () {

            speak(
                getVoiceMessage(
                    "sectors"
                )
            );

        }
    );

}


if (servicesVoiceGuideBtn) {

    servicesVoiceGuideBtn.addEventListener(
        "click",
        function () {

            speak(
                getVoiceMessage(
                    "services"
                )
            );

        }
    );

}


// =====================================================
// MANUAL SWITCH
// =====================================================

function switchToManual() {

    currentMode =
        "manual";


    localStorage.setItem(
        "citizenReadyMode",
        "manual"
    );


    applyLanguage(
        currentLanguage
    );

}


if (sectorManualBtn) {

    sectorManualBtn.addEventListener(
        "click",
        switchToManual
    );

}


if (servicesManualBtn) {

    servicesManualBtn.addEventListener(
        "click",
        switchToManual
    );

}


// =====================================================
// BACK BUTTONS
// =====================================================

if (backToModeFromSectors) {

    backToModeFromSectors.addEventListener(
        "click",
        function () {

            showPage(
                modePage
            );

        }
    );

}


if (backToSectorsBtn) {

    backToSectorsBtn.addEventListener(
        "click",
        function () {

            showPage(
                sectorsPage
            );

        }
    );

}


// =====================================================
// STARTUP
// =====================================================

// IMPORTANT:
// Do NOT call applyLanguage(localStorage language)
// here.
//
// Home page must remain English.

currentLanguage =
    "English";


// Make sure page selectors are English.

if (languageSwitcher) {
    languageSwitcher.value =
        "English";
}

if (servicesLanguageSwitcher) {
    servicesLanguageSwitcher.value =
        "English";
}


console.log(
    "Citizen Ready started."
);

console.log(
    "Home language: English"
);