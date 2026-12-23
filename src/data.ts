import faculty from "./faculty.webp";
import campus from "./campus.jpg";
export const pages = [
  ["", "Home", "முகப்பு"],
  ["about", "About", "அறிமுகம்"],
  ["academics", "Academics", "கல்வி"],
  ["admissions", "Admissions", "சேர்க்கை"],
  ["facilities", "Facilities", "வசதிகள்"],
  ["campus-chronicle", "Campus Chronicle", "பள்ளிச் செய்திகள்"],
  ["gallery", "Gallery", "படங்கள்"],
  ["contact", "Contact", "தொடர்பு"],
  ["privacy", "Privacy", "தனியுரிமை"],
  ["accessibility", "Accessibility", "அணுகல்தன்மை"],
];
export const school = {
  name: "Mazhalaiyar Matriculation Higher Secondary School",
  phone: "+917373704429",
  address:
    "Ward No. 8, 2C/1A, Middle Street, Gudalur, Theni, Tamil Nadu 625518",
  code: "33250400511",
};
export const stages = [
  [
    "LKG – UKG",
    "Kindergarten",
    "மழலையர் கல்வி",
    "First steps in language, play and learning together.",
    "மொழி, விளையாட்டு மற்றும் இணைந்து கற்றலின் தொடக்கம்.",
  ],
  [
    "I – V",
    "Primary",
    "தொடக்கக் கல்வி",
    "Building confidence in reading, writing and numbers.",
    "வாசிப்பு, எழுத்து மற்றும் எண்களில் நம்பிக்கையை வளர்த்தல்.",
  ],
  [
    "VI – VIII",
    "Middle School",
    "நடுநிலைக் கல்வி",
    "Exploring new subjects and asking independent questions.",
    "புதிய பாடங்களை அறிந்து சுயமாகக் கேள்விகள் கேட்டல்.",
  ],
  [
    "IX – X",
    "Secondary",
    "உயர்நிலைக் கல்வி",
    "Deepening subject knowledge and preparing for examinations.",
    "பாட அறிவை ஆழப்படுத்தி தேர்வுகளுக்குத் தயாராதல்.",
  ],
  [
    "XI – XII",
    "Higher Secondary",
    "மேல்நிலைக் கல்வி",
    "Choosing a direction for further study. Contact the office for available subjects.",
    "உயர்கல்விக்கான பாதையைத் தேர்ந்தெடுத்தல். பாடப்பிரிவுகளுக்கு அலுவலகத்தை அணுகவும்.",
  ],
];
export const categories = [
  ["All", "அனைத்தும்"],
  ["News", "செய்திகள்"],
  ["Events", "நிகழ்வுகள்"],
  ["Achievements", "சாதனைகள்"],
  ["Attendance awards", "வருகை விருதுகள்"],
  ["Announcements", "அறிவிப்புகள்"],
];
export type Story = {
  slug: string;
  title: string[];
  body: string[];
  date: string;
  category: number;
  image?: string;
  featured?: boolean;
  author?: string;
  published: boolean;
};
export const posts: Story[] = [];
export const photos: { src: string; caption: string[]; album: string }[] = [
  {
    src: campus,
    caption: ["School building, Gudalur", "பள்ளிக் கட்டிடம், கூடலூர்"],
    album: "Campus",
  },
  {
    src: faculty,
    caption: [
      "Faculty at a school health camp",
      "பள்ளி மருத்துவ முகாமில் ஆசிரியர்கள்",
    ],
    album: "Faculty",
  },
];
export const info: Record<string, string[][]> = {
  about: [
    [
      "About our school",
      "பள்ளி அறிமுகம்",
      "Mazhalaiyar is a recognised, privately managed unaided school on Middle Street in Gudalur, Theni district. Its classes span kindergarten through higher secondary education.",
      "தேனி மாவட்டம் கூடலூர் நடுத்தெருவில் உள்ள மழலையர் பள்ளி அங்கீகாரம் பெற்ற தனியார் சுயநிதிப் பள்ளியாகும். இங்கு மழலையர் வகுப்பு முதல் மேல்நிலை வரை கல்வி வழங்கப்படுகிறது.",
    ],
    [
      "School history",
      "பள்ளி வரலாறு",
      "Public directories list 1984 as the founding year and describe the school as co-educational. The school office can confirm these details.",
      "பொதுப் பதிவுகளில் 1984 தொடக்க ஆண்டாகவும் இருபாலர் பள்ளியாகவும் குறிப்பிடப்பட்டுள்ளது. விவரங்களை அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    ],
    ["UDISE", "யுடைஸ்", school.code, school.code],
  ],
  facilities: [
    [
      "Learning spaces",
      "கற்றல் இடங்கள்",
      "School directories list classrooms, a library and a reading corner.",
      "பொதுப் பதிவுகளில் வகுப்பறைகள், நூலகம் மற்றும் வாசிப்பு மூலை குறிப்பிடப்பட்டுள்ளன.",
    ],
    [
      "Digital learning",
      "மின்னணுக் கல்வி",
      "The same records list computers and a digital board.",
      "கணினிகளும் மின்னணுப் பலகையும் பதிவுகளில் குறிப்பிடப்பட்டுள்ளன.",
    ],
    [
      "Everyday facilities",
      "அடிப்படை வசதிகள்",
      "Drinking water, handwashing facilities and separate toilets are reported. Please check current availability with the office.",
      "குடிநீர், கை கழுவும் வசதிகள் மற்றும் தனித்தனி கழிப்பறைகள் பதிவாகியுள்ளன. தற்போதைய வசதிகளை அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    ],
  ],
  admissions: [
    [
      "Which classes are offered?",
      "எந்த வகுப்புகள் உள்ளன?",
      "LKG through Class XII. Call the school to check availability for your child’s class.",
      "எல்.கே.ஜி. முதல் பன்னிரண்டாம் வகுப்பு வரை. இடவசதியை அறிய பள்ளியை அழைக்கவும்.",
    ],
    [
      "What should I prepare?",
      "என்ன தேவை?",
      "Have the class and academic year ready. Ask about eligibility, documents, fees and dates.",
      "வகுப்பு மற்றும் கல்வியாண்டைக் குறிப்பிட்டு தகுதி, ஆவணங்கள், கட்டணம் மற்றும் தேதிகள் பற்றிக் கேட்கவும்.",
    ],
    [
      "Can I visit?",
      "நேரில் வரலாமா?",
      "Call ahead to arrange a visit and confirm the application process.",
      "நேரில் வரவும் விண்ணப்ப முறை பற்றி அறியவும் முன்கூட்டியே அழைக்கவும்.",
    ],
  ],
  privacy: [
    [
      "Your information",
      "உங்கள் தகவல்கள்",
      "This site saves your language preference on this device. It collects no applications or student records. The Contact page loads Google Maps. Map links open Google Maps, where Google’s policies apply.",
      "மொழித் தேர்வு இந்தச் சாதனத்தில் சேமிக்கப்படும். விண்ணப்பங்களோ மாணவர் விவரங்களோ சேகரிக்கப்படுவதில்லை. தொடர்புப் பக்கத்தில் கூகுள் வரைபடம் ஏற்றப்படும். வரைபட இணைப்பில் கூகுள் விதிகள் பொருந்தும்.",
    ],
  ],
  accessibility: [
    [
      "Using this site",
      "தளத்தைப் பயன்படுத்துதல்",
      "Use Tab to navigate and Escape to close dialogs. Reduced motion is supported. For help with any content, call the school.",
      "நகர்வதற்கு Tab, சாளரத்தை மூட Escape பயன்படுத்தவும். அசைவுகளைக் குறைக்கலாம். உதவிக்குப் பள்ளியை அழைக்கவும்.",
    ],
  ],
};
