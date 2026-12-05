import { services } from './data/index.js'
import { speechLang } from './i18n'
import { REGIONS } from './data/regions.js'

const norm = (s) => s.toLowerCase().replace(/[.\-,?!]/g, ' ').replace(/\s+/g, ' ').trim()
const has = (txt, words) => words.some((w) => txt.includes(w))

// English + Tamil keywords the voice parser understands
const CAT = {
  health: ['doctor', 'hospital', 'clinic', 'health', 'medicine', 'sick', 'pregnan', 'eye', 'physio', 'மருத்துவ', 'டாக்டர்', 'சுகாதார', 'கிளினிக்', 'உடல்நல', 'மருந்து', 'கண்'],
  education: ['school', 'scholarship', 'study', 'education', 'college', 'learn', 'பள்ளி', 'கல்வி', 'உதவித்தொகை', 'படிப்பு', 'கல்லூரி', 'ஸ்காலர்'],
  civic: ['ration', 'certificate', 'corporation', 'ward', 'complaint', 'aadhaar', 'civic', 'ரேஷன்', 'சான்றிதழ்', 'மாநகராட்சி', 'புகார்', 'ஆதார்', 'குடிமை'],
  jobs: ['job', 'work', 'skill', 'training', 'employment', 'livelihood', 'tailoring', 'computer', 'வேலை', 'பயிற்சி', 'வேலைவாய்ப்பு', 'திறன்', 'தையல்'],
  transport: ['bus', 'transport', 'route', 'train', 'metro', 'travel', 'பேருந்து', 'பஸ்', 'போக்குவரத்து', 'ரயில்', 'பயணம்'],
}
const AREA = {
  Adyar: ['adyar', 'அடையாறு'],
  'T. Nagar': ['t nagar', 'tnagar', 'தி நகர்', 'டி நகர்', 'தியாகராய'],
  Velachery: ['velachery', 'வேளச்சேரி'],
  Perambur: ['perambur', 'பெரம்பூர்'],
}
const ACCK = {
  wheel: ['wheelchair', 'wheel chair', 'சக்கர நாற்காலி'],
  stepfree: ['step free', 'ramp', 'படியில்லா'],
  sign: ['sign language', 'deaf', 'சைகை'],
  female: ['female', 'woman', 'women', 'lady', 'பெண்'],
  evening: ['evening', 'night', 'after work', 'மாலை', 'இரவு'],
}

// Extra keywords for Hindi, Telugu, Kannada, Malayalam, Bengali and Marathi
const MORE = {
  health: ['अस्पताल', 'डॉक्टर', 'क्लिनिक', 'स्वास्थ्य', 'दवा', 'ఆసుపత్రి', 'డాక్టర్', 'క్లినిక్', 'ఆరోగ్యం', 'ಆಸ್ಪತ್ರೆ', 'ವೈದ್ಯ', 'ಕ್ಲಿನಿಕ್', 'ಆರೋಗ್ಯ', 'ആശുപത്രി', 'ഡോക്ടർ', 'ക്ലിനിക്', 'ആരോഗ്യം', 'হাসপাতাল', 'ডাক্তার', 'ক্লিনিক', 'স্বাস্থ্য', 'रुग्णालय', 'दवाखाना', 'आरोग्य'],
  education: ['स्कूल', 'छात्रवृत्ति', 'शिक्षा', 'कॉलेज', 'పాఠశాల', 'స్కాలర్‌షిప్', 'చదువు', 'విద్య', 'ಶಾಲೆ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶಿಕ್ಷಣ', 'സ്കൂൾ', 'സ്കോളർഷിപ്പ്', 'വിദ്യാഭ്യാസം', 'স্কুল', 'বৃত্তি', 'শিক্ষা', 'शाळा', 'शिष्यवृत्ती', 'शिक्षण'],
  civic: ['राशन', 'प्रमाणपत्र', 'शिकायत', 'आधार', 'రేషన్', 'సర్టిఫికేట్', 'ఫిర్యాదు', 'ಪಡಿತರ', 'ಪ್ರಮಾಣಪತ್ರ', 'ದೂರು', 'റേഷൻ', 'സർട്ടിഫിക്കറ്റ്', 'പരാതി', 'রেশন', 'সনদ', 'অভিযোগ', 'रेशन', 'तक्रार'],
  jobs: ['नौकरी', 'रोज़गार', 'रोजगार', 'प्रशिक्षण', 'काम', 'ఉద్యోగం', 'పని', 'శిక్షణ', 'ಉದ್ಯೋಗ', 'ಕೆಲಸ', 'ತರಬೇತಿ', 'ജോലി', 'തൊഴിൽ', 'പരിശീലനം', 'চাকরি', 'কাজ', 'প্রশিক্ষণ', 'नोकरी', 'प्रशिक्षण'],
  transport: ['बस', 'परिवहन', 'ट्रेन', 'బస్సు', 'రవాణా', 'ಬಸ್', 'ಸಾರಿಗೆ', 'ബസ്', 'ഗതാഗതം', 'বাস', 'পরিবহন', 'वाहतूक'],
}
Object.keys(MORE).forEach((k) => CAT[k].push(...MORE[k]))
ACCK.wheel.push('व्हीलचेयर', 'व्हील चेयर', 'వీల్‌చైర్', 'వీల్ చైర్', 'ವೀಲ್‌ಚೇರ್', 'വീൽചെയർ', 'হুইলচেয়ার', 'व्हीलचेअर')

const MORE2 = {
  health: ['હોસ્પિટલ', 'દવાખાનું', 'ડૉક્ટર', 'ਹਸਪਤਾਲ', 'ਡਾਕਟਰ', 'ਕਲੀਨਿਕ', 'ହସ୍ପିଟାଲ', 'ଡାକ୍ତର', 'କ୍ଲିନିକ', 'ہسپتال', 'ڈاکٹر', 'کلینک', 'চিকিৎসালয়', 'ডাক্তৰ', 'अस्पताल', 'डाक्टर'],
  education: ['શાળા', 'શિષ્યવૃત્તિ', 'ਸਕੂਲ', 'ਵਜ਼ੀਫ਼ਾ', 'ਸਿੱਖਿਆ', 'ସ୍କୁଲ', 'ଛାତ୍ରବୃତ୍ତି', 'ଶିକ୍ଷା', 'اسکول', 'وظیفہ', 'تعلیم', 'বৃত্তি', 'विद्यालय', 'छात्रवृत्ति'],
  civic: ['રેશન', 'પ્રમાણપત્ર', 'ફરિયાદ', 'ਰਾਸ਼ਨ', 'ਸਰਟੀਫਿਕੇਟ', 'ਸ਼ਿਕਾਇਤ', 'ରାସନ', 'ପ୍ରମାଣପତ୍ର', 'ଅଭିଯୋଗ', 'راشن', 'سرٹیفکیٹ', 'شکایت', 'ৰেচন', 'প্ৰমাণপত্ৰ', 'राशन', 'उजुरी'],
  jobs: ['નોકરી', 'રોજગાર', 'ਨੌਕਰੀ', 'ਰੁਜ਼ਗਾਰ', 'ਸਿਖਲਾਈ', 'ଚାକିରି', 'ରୋଜଗାର', 'نوکری', 'روزگار', 'চাকৰি', 'নিযুক্তি', 'जागिर', 'तालिम'],
  transport: ['બસ', 'ਬੱਸ', 'ਆਵਾਜਾਈ', 'ବସ୍', 'ପରିବହନ', 'بس', 'ٹرانسپورٹ', 'বাছ', 'পৰিবহণ', 'यातायात'],
}
Object.keys(MORE2).forEach((k) => CAT[k].push(...MORE2[k]))

// Spoken commands (work on any page)
const CMD = {
  add: ['add to my plan', 'add to plan', 'சேர்', 'जोड़', 'చేర్చు', 'ಸೇರಿಸಿ', 'ചേർക്കുക', 'যোগ করুন', 'जोडा'],
  plan: ['my plan', 'என் திட்டம்', 'मेरी योजना', 'నా ప్రణాళిక', 'ನನ್ನ ಯೋಜನೆ', 'എന്റെ പദ്ധതി', 'আমার পরিকল্পনা', 'माझी योजना'],
  home: ['go home', 'home page', 'முகப்பு', 'होम', 'హోమ్', 'ಮುಖಪುಟ', 'ഹോം', 'হোম', 'मुख्यपृष्ठ'],
  read: ['read it', 'read aloud', 'read out', 'listen', 'படிக்க', 'படித்து', 'सुनाओ', 'पढ़ो', 'చదువు', 'ಓದಿ', 'വായിക്കുക', 'পড়ুন', 'वाचा'],
}
export const parseCommand = (text) => { const x = norm(text); return Object.keys(CMD).find((k) => has(x, CMD[k])) || null }

export const describe = (s, t) =>
  `${s.name}. ${t('hours')}: ${s.hours}. ${t('cost')}: ${s.cost}. ${t('docs')}: ${s.docs.join(', ')}. ${s.bus.stop ? `${t('bus')}: ${s.bus.stop}, ${s.bus.routes.join(', ')}` : ''}`

const ALL_AREAS = [...new Set(services.map((s) => s.area))]
const findRegion = (x) => {
  if (x.includes('bangalore')) return 'KA'
  return REGIONS.find((r) => x.includes(norm(r.city)) || x.includes(norm(r.state)))?.code || null
}

export function parseVoice(text) {
  const x = norm(text)
  const cat = Object.keys(CAT).find((k) => has(x, CAT[k])) || 'all'
  const area = Object.keys(AREA).find((k) => has(x, AREA[k])) || ALL_AREAS.find((a) => x.includes(norm(a))) || 'all'
  const acc = Object.keys(ACCK).filter((k) => has(x, ACCK[k]))
  const state = findRegion(x) || (area !== 'all' ? services.find((s) => s.area === area)?.state : null) || null
  const matched = cat !== 'all' || area !== 'all' || acc.length > 0 || !!state
  return { q: matched ? '' : text.trim(), cat, area, acc, state }
}

export function countResults({ q, cat, area, acc }, state) {
  const ql = q.toLowerCase()
  return services.filter((s) =>
    (!state || s.state === state) && (cat === 'all' || s.cat === cat) && (area === 'all' || s.area === area) &&
    acc.every((a) => s.acc.includes(a)) &&
    (!ql || `${s.name} ${s.type} ${s.area} ${s.desc}`.toLowerCase().includes(ql))
  ).length
}

export const speechSupported = () =>
  typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition)

export function speak(text, lang) {
  try {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = speechLang(lang)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
  } catch { /* speech output unavailable */ }
}
