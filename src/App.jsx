import React, { useState, useMemo, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  collection
} from 'firebase/firestore';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Check,
  ArrowRight,
  Home,
  Video,
  Settings,
  Inbox,
  Tag,
  BookOpen,
  Search,
  Download,
  Plus,
  Eye,
  AlertCircle,
  CheckCircle2,
  Sliders,
  Layers,
  LayoutDashboard,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Wind,
  Sparkles,
  MessageCircle,
  Cloud,
  CloudOff,
  Film,
  Trash2
} from 'lucide-react';

// ============================================================================
// FIREBASE INITIALIZATION (Firestore + Auth)
// ============================================================================

let app = null;
let auth = null;
let db = null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'harmony-yoga-classes';

try {
  if (typeof __firebase_config !== 'undefined' && __firebase_config) {
    const firebaseConfig = JSON.parse(__firebase_config);
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (err) {
  console.error('Firebase initialization error:', err);
}

// ============================================================================
// CURATED YOGA & FITNESS PHOTOGRAPHY (Unsplash Licensed Editorial Imagery)
// ============================================================================

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1400&q=80',
  offer: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
  intro: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=1200&q=80',
  homeYoga: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80',
  onlineYoga: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=1200&q=80',
  beginner: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  personal: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=900&q=80',
  flexibility: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&w=900&q=80',
  breathing: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=900&q=80',
  group: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=900&q=80',
  senior: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
  prenatal: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80',
  weight: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80',
  strength: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
  personalTraining: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
  homePersonalTraining: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  dietPlan: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
  meditation: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
  expectations: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=1200&q=80',
  approach: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  localGurgaon: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&w=1200&q=80',
  faqSide: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1000&q=80',
  enquirySplit: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80',
  aboutHeader: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
  plansHeader: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
  journalHeader: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1200&q=80',
  contactHeader: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80'
};

// ============================================================================
// INITIAL SEED DATA (100% Aligned with Harmony Yoga Classes Specification)
// ============================================================================

const INITIAL_BRAND = {
  brandName: 'Harmony Yoga Classes',
  tagline: 'Yoga at home in Gurgaon. Guidance online. Space to begin.',
  phone: '',
  email: '',
  domain: ''
};

const INITIAL_SERVICES = [
  {
    id: 'beginner-yoga',
    slug: 'beginner-yoga-classes',
    name: 'Beginner Yoga',
    h1: 'Beginner Yoga Classes',
    category: 'core',
    status: 'published',
    image: PHOTOS.beginner,
    imageAlt: 'Calm beginner yoga practice on a mat in natural light',
    shortDesc: 'Start with foundational movements and clear explanations. A place to ask questions and become familiar with the practice.',
    intro: 'Your first class should leave room for questions. Explore beginner yoga with Harmony Yoga Classes and discuss a starting point that takes your experience and comfort into account.',
    sections: [
      {
        heading: 'Start With Understanding',
        body: 'A new practice can feel unfamiliar, from the names of movements to knowing where to place your hands or feet. Tell your instructor what you have tried before and what you find confusing. Learning the basics is part of the class.'
      },
      {
        heading: 'Ask Before You Join',
        body: 'Check the class level, pace, group size if applicable, and what you should prepare. Let the team know if you would prefer home or online guidance.'
      }
    ],
    faqs: [
      {
        q: 'Do I need previous experience?',
        a: 'No previous yoga experience is expected when enquiring about beginner classes.'
      },
      {
        q: 'Do I need to be flexible already?',
        a: 'Tell us your starting point; you do not need to demonstrate advanced poses to enquire.'
      }
    ],
    ctaLabel: 'Find My Starting Point'
  },
  {
    id: 'personal-yoga',
    slug: 'personal-yoga-classes',
    name: 'Personal Yoga',
    h1: 'Personal Yoga Classes Built Around Your Starting Point',
    category: 'core',
    status: 'published',
    image: PHOTOS.personal,
    imageAlt: 'Focused one-to-one personal yoga session in a serene space',
    shortDesc: 'Explore one-to-one guidance with room to discuss your starting point, preferences, and goals.',
    intro: 'Explore one-to-one yoga with time to discuss your goals, ask questions, and understand the practice. Enquire about personal sessions at home in Gurgaon or online.',
    sections: [
      {
        heading: 'Give Your Questions Room',
        body: 'Perhaps you want more explanation of individual movements or a class that takes a particular preference into account. Describe what you are looking for so we can discuss whether personal sessions are suitable.'
      },
      {
        heading: 'Agree on the Practical Details',
        body: 'Confirm the instructor, schedule, session length, fee, and cancellation terms before starting. If continuity with the same instructor matters to you, ask what can be arranged rather than assuming it is guaranteed.'
      }
    ],
    faqs: [],
    ctaLabel: 'Enquire About Personal Yoga'
  },
  {
    id: 'flexibility-mobility',
    slug: 'yoga-for-flexibility-and-mobility',
    name: 'Flexibility and Mobility',
    h1: 'Yoga for Flexibility and Mobility',
    category: 'core',
    status: 'published',
    image: PHOTOS.flexibility,
    imageAlt: 'Gentle yoga stretching for flexibility and comfortable mobility',
    shortDesc: 'Give regular attention to how you move, with a practice centered on controlled movement and comfortable ranges.',
    intro: 'Make regular time to explore movement with attention and patience. Ask Harmony Yoga Classes about classes focused on flexibility and mobility at home or online.',
    sections: [
      {
        heading: 'Begin With How Movement Feels Today',
        body: 'Explain your current activity level and any movements you find difficult. The conversation should begin with your present experience, rather than a target pose or a deadline for progress.'
      },
      {
        heading: 'Keep the Goal Practical',
        body: 'You might want a more consistent movement routine or greater confidence following a guided practice. Tell us what matters in your everyday life so we can discuss the available classes.'
      }
    ],
    faqs: [],
    ctaLabel: 'Discuss My Goals'
  },
  {
    id: 'breathing-meditation',
    slug: 'breathing-and-meditation',
    name: 'Breathing and Meditation',
    h1: 'Breathing and Meditation Classes',
    category: 'core',
    status: 'published',
    image: PHOTOS.breathing,
    imageAlt: 'Peaceful seated breathing and meditation session',
    shortDesc: 'Set aside time for guided attention, simple breathing awareness, and stillness.',
    intro: 'Set aside time to pay attention, pause, and practise stillness. Enquire about Harmony Yoga Classes’ guided breathing and meditation sessions at home or online.',
    sections: [
      {
        heading: 'You Do Not Need to Have It Figured Out',
        body: 'If sitting quietly feels unfamiliar or you are unsure what meditation involves, start with those questions. Ask about the approach, length, and level of the session before joining.'
      },
      {
        heading: 'Understand the Practice First',
        body: 'Discuss the type of breathing guidance offered and any concerns before participating. Avoid forceful or advanced practices without appropriate individual guidance.'
      }
    ],
    faqs: [],
    ctaLabel: 'Explore a Guided Session'
  },
  {
    id: 'strength-and-conditioning',
    slug: 'strength-and-conditioning-training',
    name: 'Strength & Conditioning',
    h1: 'Strength and Conditioning Training in Gurgaon & Online',
    category: 'core',
    status: 'published',
    image: PHOTOS.strength,
    imageAlt: 'Structured strength and conditioning workout focusing on functional movement',
    shortDesc: 'Build functional strength, stamina, and resilience with progressive, form-focused conditioning at home or online.',
    intro: 'Build functional strength, stamina, and everyday resilience with structured strength and conditioning training at home in Gurgaon or live online with Harmony Yoga Classes.',
    sections: [
      {
        heading: 'Progressive Resistance & Core Stability',
        body: 'Training begins with your current movement baseline. Sessions combine progressive resistance, core stability, and mobility-backed conditioning so you build strength steadily without rushing into heavy loads.'
      },
      {
        heading: 'Equipment-Optional Home Setups',
        body: 'Whether you have resistance bands, dumbbells, kettlebells, or only a yoga mat, your sessions are structured around what you have available. Ask about recommended basic equipment before starting.'
      },
      {
        heading: 'Safe Form & Technique Guidance',
        body: 'Every movement is guided with clear cues on alignment, breathing, and pacing. Tell us about any previous injuries or movement limitations so we can discuss a suitable starting plan.'
      }
    ],
    faqs: [
      {
        q: 'Do I need gym machines for strength and conditioning?',
        a: 'No. Sessions can be structured using bodyweight, resistance bands, or simple free weights at home.'
      },
      {
        q: 'Is this suitable if I am new to strength training?',
        a: 'Yes. Share your current fitness level when enquiring so we can start with foundational movement patterns.'
      }
    ],
    ctaLabel: 'Enquire About Strength & Conditioning'
  },
  {
    id: 'personal-training',
    slug: 'personal-training',
    name: 'Personal Training',
    h1: 'Personal Training in Gurgaon & Online',
    category: 'core',
    status: 'published',
    image: PHOTOS.personalTraining,
    imageAlt: 'One-to-one personal training session with attentive coaching',
    shortDesc: 'One-to-one personal training tailored to your fitness level, schedule, and goals with structured accountability.',
    intro: 'One-to-one personal training tailored to your fitness level, schedule, and goals. Enquire about structured personal coaching at home in Gurgaon or live online.',
    sections: [
      {
        heading: 'Individual Assessment & Customized Progression',
        body: 'Personal training starts with a conversation about your routine, energy levels, and goals. Workouts progress week by week based on how your body responds rather than following a generic template.'
      },
      {
        heading: 'Real-Time Technique Feedback & Accountability',
        body: 'Having a dedicated coach helps you stay consistent and maintain proper form. Confirm session frequency, trainer assignment, and rescheduling terms before committing to a plan.'
      }
    ],
    faqs: [
      {
        q: 'How often should I schedule personal training sessions?',
        a: 'Most clients choose 3 to 5 sessions per week depending on their schedule and recovery. We can discuss what is realistic for you.'
      },
      {
        q: 'Can I combine yoga and personal training?',
        a: 'Yes. Many students blend strength-focused personal training with yoga for mobility and recovery.'
      }
    ],
    ctaLabel: 'Enquire About Personal Training'
  },
  {
    id: 'home-personal-training',
    slug: 'home-personal-training-gurgaon',
    name: 'Home Personal Training',
    h1: 'Home Personal Training in Gurgaon',
    category: 'core',
    status: 'published',
    image: PHOTOS.homePersonalTraining,
    imageAlt: 'Private home personal training session in a bright apartment space',
    shortDesc: 'Train in the privacy of your own space in Gurgaon with apartment-friendly workouts and no gym commute.',
    intro: 'Train in the privacy of your own space with home personal training in Gurgaon. Share your locality and preferred timings to check trainer availability.',
    sections: [
      {
        heading: 'No Gym Commute, Apartment-Friendly Workouts',
        body: 'Skip traffic and crowded gym floors. Our home personal training sessions are designed to work comfortably in living rooms, balconies, or society spaces with minimal equipment.'
      },
      {
        heading: 'Locality-Based Scheduling in Gurgaon',
        body: 'Share your sector, locality, or society name in Gurgaon/Gurugram along with your preferred morning or evening slots so we can confirm trainer availability and current fees.'
      }
    ],
    faqs: [
      {
        q: 'How much space do I need for home personal training?',
        a: 'An uncluttered area roughly the size of two yoga mats is usually enough for most functional and bodyweight workouts.'
      },
      {
        q: 'Which Gurgaon sectors do you cover?',
        a: 'Share your sector or society name in your enquiry and we will confirm trainer availability for your address.'
      }
    ],
    ctaLabel: 'Check Home Trainer Availability'
  },
  {
    id: 'diet-plan',
    slug: 'diet-plan-and-nutrition',
    name: 'Diet Plan',
    h1: 'Practical Diet Plan & Nutrition Guidance',
    category: 'core',
    status: 'published',
    image: PHOTOS.dietPlan,
    imageAlt: 'Balanced, wholesome everyday meal preparation for sustainable nutrition',
    shortDesc: 'Sustainable, practical diet plan and nutrition guidance designed around everyday Indian meals and your routine.',
    intro: 'Explore sustainable, practical diet plan and nutrition guidance designed around everyday Indian meals and your fitness routine. Enquire with Harmony Yoga Classes.',
    sections: [
      {
        heading: 'Built Around Everyday Indian Meals',
        body: 'A workable diet plan should fit your kitchen, work hours, and food preferences—not rely on extreme restrictions or hard-to-find ingredients. We focus on balanced portions, protein adequacy, and regular meal timing.'
      },
      {
        heading: 'Realistic, Non-Medical Guidance',
        body: 'Our nutrition guidance supports everyday energy, hydration, and routine habits alongside your yoga or training practice. It is general wellness guidance—not a medical diet or clinical treatment for health conditions.'
      }
    ],
    faqs: [
      {
        q: 'Do you support vegetarian and home-cooked Indian diets?',
        a: 'Yes. Guidance is shaped around your actual household meals, vegetarian or non-vegetarian preferences, and schedule.'
      },
      {
        q: 'Is this a medical nutrition plan?',
        a: 'No. For medical conditions or clinical dietary requirements, please consult a qualified doctor or registered clinical dietitian.'
      }
    ],
    ctaLabel: 'Ask About Diet Plan Guidance'
  },
  {
    id: 'meditation-classes',
    slug: 'meditation-classes',
    name: 'Meditation',
    h1: 'Guided Meditation Classes in Gurgaon & Online',
    category: 'core',
    status: 'published',
    image: PHOTOS.meditation,
    imageAlt: 'Calm guided meditation session in a peaceful sunlit room',
    shortDesc: 'Build a calm, consistent meditation practice with live guided breath awareness and mindfulness sessions.',
    intro: 'Build a calm, consistent meditation practice with live guided meditation classes at home in Gurgaon or online at Harmony Yoga Classes.',
    sections: [
      {
        heading: 'Breath Awareness & Stress-Unwinding Routines',
        body: 'Guided sessions help you step out of a busy workday through simple breath awareness, body-scan relaxation, and structured mindfulness—without needing prior experience.'
      },
      {
        heading: 'Beginner-Friendly & Comfortable Practice',
        body: 'You do not need to sit cross-legged on the floor to meditate. Practise seated in a chair, on a cushion, or in any comfortable upright posture at a time that fits your week.'
      }
    ],
    faqs: [
      {
        q: 'What if my mind wanders during meditation?',
        a: 'A wandering mind is completely normal. Guided sessions give you simple anchors like the breath so you can gently return your attention.'
      },
      {
        q: 'How long are guided meditation sessions?',
        a: 'Session length depends on the format you choose. Ask about current timings and durations when you enquire.'
      }
    ],
    ctaLabel: 'Enquire About Meditation Classes'
  },
  {
    id: 'group-yoga',
    slug: 'group-yoga-classes',
    name: 'Group Yoga',
    h1: 'Group Yoga Classes',
    category: 'specialist',
    status: 'draft',
    image: PHOTOS.group,
    imageAlt: 'Small shared group yoga session',
    reviewNote: 'Start as draft until group formats, class sizes, and schedules are confirmed.',
    shortDesc: 'Practise alongside others in a shared class. Ask about group formats, class size, level, and available schedules.',
    intro: 'Practise alongside others in a shared class. Ask about group formats, class size, level, and available schedules before booking.',
    sections: [
      {
        heading: 'Shared Practice Expectations',
        body: 'A group class works best when you understand its pace and expectations. Confirm whether the session is online or arranged for an existing group, what space is needed, and how the instructor supports different experience levels.'
      }
    ],
    faqs: [],
    ctaLabel: 'Ask About Group Sessions'
  },
  {
    id: 'senior-yoga',
    slug: 'senior-yoga-classes',
    name: 'Senior Yoga',
    h1: 'Yoga Classes for Seniors',
    category: 'specialist',
    status: 'draft',
    image: PHOTOS.senior,
    imageAlt: 'Gentle accessible movement practice',
    reviewNote: 'Specialist review required before publishing. Confirm instructor training.',
    shortDesc: 'Explore a considered approach to yoga with space to discuss mobility, comfort, and previous experience.',
    intro: 'Explore a considered approach to yoga with space to discuss mobility, comfort, and previous experience.',
    sections: [
      {
        heading: 'Individual Suitability First',
        body: 'Before arranging a session, explain the participant’s needs and ask about the instructor’s relevant training. Discuss any assistance, equipment, or modifications that may be needed. Suitability must be assessed individually; age alone does not determine the right class.'
      }
    ],
    faqs: [],
    ctaLabel: 'Discuss Class Suitability'
  },
  {
    id: 'prenatal-postnatal',
    slug: 'prenatal-postnatal-yoga',
    name: 'Prenatal & Postnatal Yoga',
    h1: 'Prenatal and Postnatal Yoga Enquiries',
    category: 'specialist',
    status: 'draft',
    image: PHOTOS.prenatal,
    imageAlt: 'Gentle supportive yoga posture',
    reviewNote: 'Specialist review required. Confirm certified instructor availability before publishing.',
    shortDesc: 'Ask about pregnancy and postnatal yoga with an appropriately trained instructor.',
    intro: 'Ask about pregnancy and postnatal yoga with an appropriately trained instructor. Availability and suitability need to be confirmed before booking.',
    sections: [
      {
        heading: 'Individual Circumstances & Guidance',
        body: 'Pregnancy and recovery involve individual circumstances. Discuss your stage, relevant advice from your maternity care professional, and the instructor’s specialist qualifications. Suitability is always confirmed individually.'
      }
    ],
    faqs: [],
    ctaLabel: 'Ask About Specialist Guidance'
  },
  {
    id: 'weight-management',
    slug: 'yoga-for-weight-management',
    name: 'Weight-Management Support',
    h1: 'Yoga as Part of Your Weight-Management Routine',
    category: 'specialist',
    status: 'draft',
    image: PHOTOS.weight,
    imageAlt: 'Active mindful movement routine',
    reviewNote: 'Draft pending review of health-related copy. No guaranteed outcome claims.',
    shortDesc: 'Explore yoga as one part of a broader approach to regular movement and everyday wellbeing.',
    intro: 'Explore yoga as one part of a broader approach to regular movement and everyday wellbeing.',
    sections: [
      {
        heading: 'A Sustainable Routine',
        body: 'Tell us about your goals and the kind of routine you can maintain. We focus on consistent, sustainable movement rather than promised numbers or fixed timelines.'
      }
    ],
    faqs: [],
    ctaLabel: 'Discuss My Routine'
  }
];

const FORMAT_PAGES = {
  'yoga-at-home-gurgaon': {
    id: 'yoga-at-home-gurgaon',
    eyebrow: 'AT-HOME PRACTICE · GURGAON',
    h1: 'Yoga Classes at Home in Gurgaon',
    image: PHOTOS.homeYoga,
    imageAlt: 'Yoga practice in a bright living room at home',
    intro: 'Bring your yoga practice into the space where you feel comfortable. Harmony Yoga Classes offers home yoga classes in Gurgaon, with availability confirmed for your locality and preferred schedule.',
    sections: [
      {
        heading: 'Make Practice Part of Your Day',
        body: 'Removing an extra journey can make it easier to consider a regular class. You might prefer an early session before work or a quieter time later in the day. Share the times you can realistically attend so we can discuss available options.'
      },
      {
        heading: 'Before We Arrange a Home Session',
        body: 'Tell us your locality, whether you are new to yoga, and what you hope to work on. We’ll confirm availability, discuss the format, and explain the fee before you decide.'
      },
      {
        heading: 'Prepare a Comfortable Space',
        body: 'Choose an uncluttered area where you can move without obstacles. Ask what equipment is needed and whether your available space is suitable when arranging the session.'
      },
      {
        heading: 'Home Yoga Fees and Availability',
        body: 'Contact us for current plans and the available timings for your address. Confirm session duration, package terms, and rescheduling arrangements before booking.'
      }
    ],
    faqs: [
      { q: 'Which localities do you cover?', a: 'Share your location in Gurgaon for confirmation of instructor availability.' },
      { q: 'Can classes take place in an apartment?', a: 'Yes. Tell us about the available space so suitability can be discussed.' },
      { q: 'Is the booking confirmed after submitting the form?', a: 'No; the team will contact you to confirm details, fees, and availability.' }
    ],
    ctaLabel: 'Check Home Class Availability',
    defaultFormat: 'home'
  },
  'online-yoga-classes': {
    id: 'online-yoga-classes',
    eyebrow: 'LIVE ONLINE SESSIONS',
    h1: 'Live Online Yoga Classes',
    image: PHOTOS.onlineYoga,
    imageAlt: 'Live online yoga class from a peaceful room at home',
    intro: 'Join Harmony Yoga Classes online from a comfortable space. Explore live yoga sessions and ask about the format, level, and timings that fit your routine.',
    sections: [
      {
        heading: 'Know How Your Online Class Will Work',
        body: 'Before joining, confirm whether the class is private or shared, how long it lasts, and which platform is used. Ask how the instructor gives guidance and what camera setup is needed.'
      },
      {
        heading: 'Get Your Space Ready',
        body: 'Choose a stable internet connection and enough clear space to move. Position your device so you can follow the instructor comfortably. Discuss any limitations of your setup in advance.'
      },
      {
        heading: 'Choose a Time You Can Return To',
        body: 'Send your preferred days and time zone with your enquiry. We’ll share current availability so you can decide whether the schedule works for you.'
      }
    ],
    faqs: [
      { q: 'Are classes live or recorded?', a: 'This service is for live online classes with real-time guidance.' },
      { q: 'Can I join as a beginner?', a: 'Explain your experience when enquiring so an appropriate starting point can be discussed.' },
      { q: 'Are recordings available?', a: 'Please ask before booking; session recordings are not included by default.' }
    ],
    ctaLabel: 'Ask About Online Classes',
    defaultFormat: 'online'
  }
};

const HOME_FAQS = [
  {
    q: 'Does Harmony Yoga Classes offer yoga classes at home in Gurgaon?',
    a: 'Yes. Harmony Yoga Classes offers at-home yoga classes in Gurgaon. Share your locality and preferred schedule so we can confirm availability for your address.'
  },
  {
    q: 'Can I join yoga classes online?',
    a: 'Yes. Harmony Yoga Classes offers live online yoga classes. Contact us for current timings, class formats, and joining details.'
  },
  {
    q: 'How much do the classes cost?',
    a: 'Fees depend on the class format and plan. Tell us whether you are interested in home or online sessions, and we’ll share the available options and their current prices.'
  },
  {
    q: 'Is there an introductory or trial class?',
    a: 'Ask about current introductory options when you enquire. Availability and any applicable fee will be confirmed before you book.'
  },
  {
    q: 'Can I enquire if I have never tried yoga?',
    a: 'Yes. Mention that you are new to yoga so we can discuss a suitable starting point and answer your questions about the first session.'
  },
  {
    q: 'What information should I send with my enquiry?',
    a: 'Share your preferred class format, goal, and available times. For home classes, include your Gurgaon locality. For online sessions, include your time zone.'
  },
  {
    q: 'Are classes held at a studio?',
    a: 'Harmony Yoga Classes currently offers sessions at clients’ homes and online. Contact us to discuss which option works for you.'
  }
];

const INITIAL_POSTS = [
  {
    id: 'post-1',
    slug: 'what-to-ask-before-booking-first-yoga-class',
    title: 'What to Ask Before Booking Your First Yoga Class',
    excerpt: 'Format, teacher experience, schedule, fees, and practical expectations to clarify before you begin.',
    body: 'Starting a yoga practice is much easier when you know what to expect. Before confirming your first session—whether at home or online—consider asking five straightforward questions:\n\n1. Format: Is the class one-to-one or shared?\n2. Instructor: Who will guide the session, and what is their teaching background?\n3. Level: What does the class assume you already know?\n4. Schedule: How long is each session, and what happens if you need to reschedule?\n5. Fees: What are the current plan options and validity terms?\n\nClear answers upfront help you choose a class you can comfortably return to.',
    status: 'draft',
    updatedAt: '2026-10-23'
  },
  {
    id: 'post-2',
    slug: 'preparing-a-space-for-online-yoga',
    title: 'Preparing a Space for an Online Yoga Class',
    excerpt: 'A practical setup checklist for device positioning, lighting, and clear floor space at home.',
    body: 'You do not need a dedicated studio room to join a live online yoga session. A clear floor area slightly larger than your mat, a stable internet connection, and a device positioned at a slight distance so your instructor can see your posture are usually enough.\n\nBefore your first class, test your camera angle while standing and seated, and let your instructor know about any space constraints.',
    status: 'draft',
    updatedAt: '2026-10-23'
  },
  {
    id: 'post-3',
    slug: 'home-or-online-yoga-how-to-choose',
    title: 'Home or Online Yoga: Questions to Help You Choose',
    excerpt: 'Weighing privacy, commute, available space, and scheduling when deciding between home and live online sessions.',
    body: 'Both at-home and live online yoga remove the commute to a studio, but they fit different routines. Home sessions in Gurgaon offer in-person presence in your own space, while online sessions give you flexibility if you travel or prefer joining from a quieter room.\n\nConsider your weekly schedule, your available floor space, and which format you are most likely to attend consistently.',
    status: 'draft',
    updatedAt: '2026-10-23'
  },
  {
    id: 'post-4',
    slug: 'returning-to-yoga-after-a-break',
    title: 'Returning to Yoga After a Break: Questions to Discuss With Your Instructor',
    excerpt: 'How to restart a movement routine thoughtfully without rushing or comparing yourself to past sessions.',
    body: 'Coming back to yoga after months or years away is common. Rather than trying to pick up exactly where you left off, start by telling your instructor how your body feels today, what your current weekly activity looks like, and what pace feels manageable.\n\nIf you have any medical considerations, always consult your healthcare professional and share relevant guidance before starting.',
    status: 'draft',
    updatedAt: '2026-10-23'
  }
];

const INITIAL_OFFER = {
  enabled: true,
  mode: 'neutral',
  id: 'neutral-intro-banner',
  neutralHeading: 'Thinking About Your First Class?',
  neutralBody: 'Tell us a little about yourself and ask about current introductory options, class availability, and fees.',
  neutralCta: 'Ask About Getting Started',
  promoHeading: 'Introductory Home & Online Consultation',
  promoBody: 'Enquire this month to discuss a tailored starting plan and current introductory session terms.',
  promoCta: 'Enquire About This Option',
  promoTerms: 'Subject to instructor availability in Gurgaon or online time slots. Fees confirmed prior to booking.'
};

const INITIAL_SEO = [
  { route: '/', page: 'Home', title: 'Yoga Classes in Gurgaon & Online | Harmony Yoga Classes', description: 'Explore yoga classes at home in Gurgaon and live online with Harmony Yoga Classes. Ask about class formats, availability, and fees to find your starting point.' },
  { route: '/yoga-at-home-gurgaon', page: 'Home Service', title: 'Yoga Classes at Home in Gurgaon | Harmony Yoga Classes', description: 'Looking for home yoga classes in Gurgaon? Share your locality and schedule with Harmony Yoga Classes to check availability, class options, and current fees.' },
  { route: '/online-yoga-classes', page: 'Online', title: 'Live Online Yoga Classes | Harmony Yoga Classes', description: 'Explore live online yoga with Harmony Yoga Classes. Ask about beginner and personal sessions, class schedules, joining details, and current fees.' },
  { route: '/beginner-yoga-classes', page: 'Beginners', title: 'Beginner Yoga Classes at Home & Online | Harmony Yoga Classes', description: 'New to yoga? Explore beginner classes with Harmony Yoga Classes. Discuss your experience, preferred format, and questions before choosing your first session.' },
  { route: '/personal-yoga-classes', page: 'Personal Yoga', title: 'Personal Yoga Classes in Gurgaon & Online | Harmony Yoga Classes', description: 'Enquire about one-to-one yoga at home in Gurgaon or online. Discuss your goals, preferred schedule, and available personal class options.' },
  { route: '/strength-and-conditioning-training', page: 'Strength & Conditioning', title: 'Strength and Conditioning Training in Gurgaon & Online | Harmony Yoga Classes', description: 'Build functional strength, stamina, and resilience with structured strength and conditioning training at home in Gurgaon or live online with Harmony Yoga Classes.' },
  { route: '/personal-training', page: 'Personal Training', title: 'Personal Training in Gurgaon & Online | Harmony Yoga Classes', description: 'One-to-one personal training tailored to your fitness level, schedule, and goals. Enquire about structured personal coaching at home in Gurgaon or online.' },
  { route: '/home-personal-training-gurgaon', page: 'Home Personal Training', title: 'Home Personal Training in Gurgaon | Harmony Yoga Classes', description: 'Train in the privacy of your own space with home personal training in Gurgaon. Share your locality and preferred timings to check trainer availability.' },
  { route: '/diet-plan-and-nutrition', page: 'Diet Plan', title: 'Practical Diet Plan & Nutrition Guidance | Harmony Yoga Classes', description: 'Explore sustainable, practical diet plan and nutrition guidance designed around everyday Indian meals and your fitness routine. Enquire with Harmony Yoga Classes.' },
  { route: '/meditation-classes', page: 'Meditation', title: 'Guided Meditation Classes in Gurgaon & Online | Harmony Yoga Classes', description: 'Build a calm, consistent meditation practice with live guided meditation classes at home in Gurgaon or online at Harmony Yoga Classes.' },
  { route: '/about', page: 'About', title: 'About Harmony Yoga Classes | Home & Online Yoga Classes', description: 'Get to know Harmony Yoga Classes and explore yoga at home in Gurgaon or online. Learn about the approach and ask questions before choosing a class.' },
  { route: '/plans', page: 'Plans', title: 'Yoga Class Plans & Fees | Harmony Yoga Classes', description: 'Ask about Harmony Yoga Classes’ current yoga class fees, plans, session options, and availability for at-home and online practice.' },
  { route: '/contact', page: 'Contact', title: 'Enquire About Yoga Classes | Harmony Yoga Classes', description: 'Contact Harmony Yoga Classes about home yoga in Gurgaon or live online classes. Share your goals, location, and preferred timing to explore available options.' },
  { route: '/blog', page: 'Journal', title: 'Yoga Questions & Practical Guides | Harmony Yoga Classes Journal', description: 'Explore practical guidance on starting yoga, choosing classes, and preparing for at-home or online sessions in the Harmony Yoga Classes Journal.' }
];

const INITIAL_CHECKLIST = [
  { id: 'domain', label: 'Verified production domain & SSL configured', done: false },
  { id: 'contact', label: 'Business phone number & email added', done: false },
  { id: 'locations', label: 'Confirmed Gurgaon service localities', done: false },
  { id: 'instructors', label: 'Instructor profiles & qualifications verified', done: false },
  { id: 'fees', label: 'Current fees, plans & introductory terms approved', done: false },
  { id: 'legal', label: 'Privacy Policy & Terms reviewed by owner', done: false },
  { id: 'db', label: 'Production PostgreSQL & backups connected', done: false },
  { id: 'media', label: 'Durable S3-compatible media storage & licensed photos', done: false }
];

const INITIAL_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Foundational Morning Mobility & Gentle Flow',
    category: 'Beginner Yoga',
    duration: '08:20',
    description: 'A calm walkthrough of foundational postures, breath cues, and comfortable pacing for beginners practising at home.',
    thumbnail: PHOTOS.beginner,
    videoUrl: 'https://www.youtube.com/watch?v=v7AYKMP6rOE',
    status: 'published'
  },
  {
    id: 'vid-2',
    title: 'Apartment-Friendly Strength & Conditioning Preview',
    category: 'Strength & Conditioning',
    duration: '06:45',
    description: 'See how progressive bodyweight and core stability movements are structured safely in a home living-room space.',
    thumbnail: PHOTOS.strength,
    videoUrl: 'https://www.youtube.com/watch?v=UItWltVZZmE',
    status: 'published'
  },
  {
    id: 'vid-3',
    title: '5-Minute Guided Breath Awareness & Stillness',
    category: 'Meditation',
    duration: '05:10',
    description: 'A short seated breathing and mindfulness session to help unwind after a long workday—no prior experience required.',
    thumbnail: PHOTOS.meditation,
    videoUrl: 'https://www.youtube.com/watch?v=inpok4MKVLM',
    status: 'published'
  }
];

function getVideoEmbedInfo(url) {
  if (!url) return { type: 'invalid', src: '' };
  const trimmed = url.trim();
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
    };
  }
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`
    };
  }
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', src: trimmed };
  }
  return { type: 'link', src: trimmed };
}

// ============================================================================
// INTERACTIVE ANIMATION HOOKS & VISUAL PRIMITIVES
// ============================================================================

function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function Reveal({ children, variant = 'fade-up', delay = 0, className = '' }) {
  const [ref, isVisible] = useScrollReveal();
  const hiddenTransforms = {
    'fade-up': 'translate-y-8 opacity-0',
    'slide-left': '-translate-x-8 opacity-0',
    'slide-right': 'translate-x-8 opacity-0',
    'scale-in': 'scale-95 opacity-0'
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible
          ? 'translate-y-0 translate-x-0 scale-100 opacity-100'
          : hiddenTransforms[variant] || hiddenTransforms['fade-up']
      } ${className}`}
    >
      {children}
    </div>
  );
}

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
      <div
        className="h-full bg-[#C64F14] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

const EditorialHeading = ({ as: Tag = 'h2', className = '', children }) => (
  <Tag
    style={{ fontFamily: 'Georgia, "Playfair Display", "Times New Roman", serif' }}
    className={`tracking-tight ${className}`}
  >
    {children}
  </Tag>
);

const BrandMark = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    <path
      d="M16 7C13 11.5 11.5 15.5 11.5 19C11.5 21.8 13.5 24 16 24C18.5 24 20.5 21.8 20.5 19C20.5 15.5 19 11.5 16 7Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M16 14V24M11.5 19C9 17.8 7.5 15.5 7.5 13C10 13.5 12 15 13.2 17M20.5 19C23 17.8 24.5 15.5 24.5 13C22 13.5 20 15 18.8 17"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

function EditorialPhoto({ src, alt, aspect = 'aspect-[4/3]', className = '' }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl bg-[#EEF4EF] shadow-md ${aspect} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
    </div>
  );
}

const StatusBadge = ({ status }) => {
  const styles = {
    published: 'bg-[#EEF4EF] text-[#184D36] border-[#184D36]/20',
    draft: 'bg-amber-50 text-amber-800 border-amber-200',
    New: 'bg-orange-50 text-[#C64F14] border-[#C64F14]/25',
    Contacted: 'bg-blue-50 text-blue-800 border-blue-200',
    Qualified: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Trial Requested': 'bg-purple-50 text-purple-800 border-purple-200',
    Booked: 'bg-[#184D36] text-white border-[#184D36]',
    Closed: 'bg-neutral-100 text-neutral-700 border-neutral-200',
    Spam: 'bg-red-50 text-red-700 border-red-200'
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || 'bg-neutral-100 text-neutral-700 border-neutral-200'}`}>
      {status}
    </span>
  );
};

// ============================================================================
// INTERACTIVE 1-MINUTE GUIDED BREATHING WIDGET
// ============================================================================

function GuidedBreathingWidget() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    if (elapsed >= 60) {
      setIsRunning(false);
      return;
    }
    const timer = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= 60) {
          setIsRunning(false);
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, elapsed]);

  const cyclePos = elapsed % 12;
  let phase = 'Ready';
  let phaseSub = '4s Inhale · 4s Hold · 4s Exhale';
  let circleScale = 'scale-75';

  if (isRunning) {
    if (cyclePos < 4) {
      phase = 'Inhale';
      phaseSub = `Breathe in slowly (${4 - cyclePos}s)`;
      circleScale = 'scale-110';
    } else if (cyclePos < 8) {
      phase = 'Hold';
      phaseSub = `Rest softly (${8 - cyclePos}s)`;
      circleScale = 'scale-110';
    } else {
      phase = 'Exhale';
      phaseSub = `Release gently (${12 - cyclePos}s)`;
      circleScale = 'scale-75';
    }
  } else if (elapsed === 60) {
    phase = 'Complete';
    phaseSub = 'One quiet minute taken for yourself.';
    circleScale = 'scale-90';
  }

  return (
    <div className="bg-[#184D36] text-white rounded-3xl p-8 sm:p-12 overflow-hidden relative shadow-lg">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-100 text-xs font-medium tracking-wide uppercase">
            <Wind className="w-3.5 h-3.5" />
            Take a 1-Minute Breath
          </div>
          <EditorialHeading as="h2" className="text-2xl sm:text-3xl font-semibold text-white">
            Pause Before Your Next Step
          </EditorialHeading>
          <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
            A yoga practice begins with attention to the breath. Try five slow, steady 4-4-4 breathing cycles right here to settle your pace.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (elapsed >= 60) setElapsed(0);
                setIsRunning(!isRunning);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium transition-colors shadow-sm"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRunning ? 'Pause' : elapsed > 0 && elapsed < 60 ? 'Resume' : 'Start 1-Minute Breath'}
            </button>
            {elapsed > 0 && (
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setElapsed(0);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-4">
          <div className="relative w-52 h-52 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full bg-white/10 transition-transform duration-[3800ms] ease-in-out ${circleScale}`}
            />
            <div
              className={`absolute inset-4 rounded-full bg-[#EEF4EF]/20 border border-white/25 transition-transform duration-[3800ms] ease-in-out ${circleScale}`}
            />
            <div className="relative z-10 text-center px-4">
              <span
                style={{ fontFamily: 'Georgia, serif' }}
                className="block text-2xl font-semibold text-white tracking-wide"
              >
                {phase}
              </span>
              <span className="block text-xs text-emerald-100/80 mt-1">{phaseSub}</span>
              <span className="block text-xs font-mono text-white/60 mt-2">
                {String(60 - elapsed).padStart(2, '0')}s remaining
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// REUSABLE ENQUIRY FORM COMPONENT
// ============================================================================

function EnquiryForm({
  publishedServices,
  onSubmitEnquiry,
  defaultFormat = 'home',
  defaultProgram = '',
  offerAttribution = null,
  sourcePage = 'Contact',
  onOpenPrivacy
}) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState(defaultFormat);
  const [program, setProgram] = useState(defaultProgram || 'Help me choose');
  const [locality, setLocality] = useState('');
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (defaultFormat) setFormat(defaultFormat);
  }, [defaultFormat]);

  useEffect(() => {
    if (defaultProgram) setProgram(defaultProgram);
  }, [defaultProgram]);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Please enter your name.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (format === 'home' && !locality.trim()) {
      newErrors.locality = 'Please share your Gurgaon sector, locality, or society name.';
    }
    if (format === 'online' && !timezone.trim()) {
      newErrors.timezone = 'Please confirm your time zone for online sessions.';
    }
    if (!consent) {
      newErrors.consent = 'Please confirm permission for Harmony Yoga Classes to contact you regarding this enquiry.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const refId = `HYC-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const record = {
      id: refId,
      name: name.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      email: email.trim(),
      format: format === 'home' ? 'Yoga at Home (Gurgaon)' : 'Live Online',
      program,
      localityOrTimezone: format === 'home' ? locality.trim() : timezone.trim(),
      preferredTime: preferredTime.trim(),
      message: message.trim(),
      sourcePage,
      offerAttribution: offerAttribution || 'None',
      status: 'New',
      followUpDate: '',
      notes: [],
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    };

    onSubmitEnquiry(record);
    setSubmittedRef(refId);
    setErrors({});
    setName('');
    setPhone('');
    setEmail('');
    setLocality('');
    setPreferredTime('');
    setMessage('');
    setConsent(false);
  };

  if (submittedRef) {
    return (
      <div className="bg-[#EEF4EF] border border-[#184D36]/20 rounded-2xl p-6 sm:p-8 text-left">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#184D36] shrink-0 mt-0.5" />
          <div>
            <EditorialHeading as="h3" className="text-xl font-semibold text-[#184D36] mb-2">
              Enquiry Received
            </EditorialHeading>
            <p className="text-[#171B18] leading-relaxed mb-4">
              Thank you. Your enquiry has been received. Our team will contact you to discuss availability and next steps. Your class is not confirmed yet.
            </p>
            <p className="text-xs text-[#171B18]/70 mb-5">
              Reference ID: <span className="font-mono font-medium text-[#171B18]">{submittedRef}</span> · Saved live to Admin CMS Enquiries.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="text-sm font-medium text-[#184D36] underline underline-offset-4 hover:text-[#C64F14] transition-colors"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
      {offerAttribution && (
        <div className="flex items-center gap-2 text-xs font-medium text-[#184D36] bg-[#EEF4EF] px-3.5 py-2.5 rounded-xl border border-[#184D36]/15">
          <Tag className="w-3.5 h-3.5 shrink-0" />
          <span>Enquiring via: <strong>{offerAttribution}</strong></span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-sm font-medium text-[#171B18] mb-1.5">
            Full Name <span className="text-[#C64F14]">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-sm font-medium text-[#171B18] mb-1.5">
            Phone Number <span className="text-[#C64F14]">*</span>
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-24 px-2 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
            >
              <option value="+91">+91 IN</option>
              <option value="+1">+1 US/CA</option>
              <option value="+44">+44 UK</option>
              <option value="+971">+971 UAE</option>
              <option value="+65">+65 SG</option>
              <option value="+61">+61 AU</option>
            </select>
            <input
              id="enq-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98765 43210"
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
            />
          </div>
          {errors.phone && <p className="mt-1 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-sm font-medium text-[#171B18] mb-1.5">
            Email Address <span className="text-neutral-500 font-normal">(optional)</span>
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enq-program" className="block text-sm font-medium text-[#171B18] mb-1.5">
            Interested Program
          </label>
          <select
            id="enq-program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
          >
            <option value="Help me choose">Help me choose</option>
            {publishedServices.map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-[#171B18] mb-2">
          Preferred Format <span className="text-[#C64F14]">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
              format === 'home'
                ? 'border-[#184D36] bg-[#EEF4EF] shadow-sm'
                : 'border-neutral-300 bg-white hover:bg-[#FAF8F3]'
            }`}
          >
            <input
              type="radio"
              name="format"
              value="home"
              checked={format === 'home'}
              onChange={() => setFormat('home')}
              className="accent-[#184D36] w-4 h-4"
            />
            <div>
              <span className="block text-sm font-medium text-[#171B18]">Yoga at Home in Gurgaon</span>
              <span className="block text-xs text-neutral-600">Subject to locality availability</span>
            </div>
          </label>

          <label
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
              format === 'online'
                ? 'border-[#184D36] bg-[#EEF4EF] shadow-sm'
                : 'border-neutral-300 bg-white hover:bg-[#FAF8F3]'
            }`}
          >
            <input
              type="radio"
              name="format"
              value="online"
              checked={format === 'online'}
              onChange={() => setFormat('online')}
              className="accent-[#184D36] w-4 h-4"
            />
            <div>
              <span className="block text-sm font-medium text-[#171B18]">Live Online Classes</span>
              <span className="block text-xs text-neutral-600">Interactive live video guidance</span>
            </div>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {format === 'home' ? (
          <div>
            <label htmlFor="enq-locality" className="block text-sm font-medium text-[#171B18] mb-1.5">
              Locality / Sector in Gurgaon <span className="text-[#C64F14]">*</span>
            </label>
            <input
              id="enq-locality"
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="e.g., Sector 56, DLF Phase 4"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
            />
            {errors.locality && <p className="mt-1 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.locality}</p>}
          </div>
        ) : (
          <div>
            <label htmlFor="enq-tz" className="block text-sm font-medium text-[#171B18] mb-1.5">
              Your Time Zone <span className="text-[#C64F14]">*</span>
            </label>
            <input
              id="enq-tz"
              type="text"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              placeholder="e.g., Asia/Kolkata (IST)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
            />
            {errors.timezone && <p className="mt-1 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.timezone}</p>}
          </div>
        )}

        <div>
          <label htmlFor="enq-time" className="block text-sm font-medium text-[#171B18] mb-1.5">
            Preferred Days &amp; Time <span className="text-neutral-500 font-normal">(optional)</span>
          </label>
          <input
            id="enq-time"
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="e.g., Weekday mornings 7–8 AM"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-msg" className="block text-sm font-medium text-[#171B18] mb-1.5">
          Message <span className="text-neutral-500 font-normal">(optional)</span>
        </label>
        <textarea
          id="enq-msg"
          rows={3}
          maxLength={600}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your starting point or questions..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[#171B18] focus:outline-none focus:ring-2 focus:ring-[#184D36]/30 focus:border-[#184D36]"
        />
        <p className="mt-1 text-xs text-neutral-500">
          Please avoid sharing detailed medical information here.
        </p>
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[#184D36] rounded"
          />
          <span className="text-sm text-[#171B18]/85 leading-snug">
            I give permission for Harmony Yoga Classes to contact me about this class enquiry. Read our{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#184D36] underline underline-offset-2 hover:text-[#C64F14]"
            >
              Privacy Notice (Draft)
            </button>. <span className="text-[#C64F14]">*</span>
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.consent}</p>}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white font-medium text-sm transition-all shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#C64F14]/40"
        >
          Send My Enquiry
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// SMOOTH FAQ ACCORDION COMPONENT
// ============================================================================

function FaqAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between gap-4 text-left py-1.5 focus:outline-none group"
            >
              <span className="text-base font-medium text-[#171B18] group-hover:text-[#184D36] transition-colors">
                {item.q}
              </span>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-[#184D36] text-white rotate-180' : 'bg-[#EEF4EF] text-[#184D36]'}`}>
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-base text-[#171B18]/80 leading-relaxed pr-6 pb-1">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [mode, setMode] = useState('public');
  const [currentRoute, setCurrentRoute] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [classesDropdownOpen, setClassesDropdownOpen] = useState(false);
  const [mobileClassesOpen, setMobileClassesOpen] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const classesDropdownRef = useRef(null);
  const [enquiryContext, setEnquiryContext] = useState({
    format: 'home',
    program: 'Help me choose',
    offer: null
  });
  const [activePostSlug, setActivePostSlug] = useState(null);

  // Firebase Auth & Sync State
  const [user, setUser] = useState(null);
  const [dbConnected, setDbConnected] = useState(false);
  const [syncError, setSyncError] = useState(null);

  // CMS Live State (Synced with Firestore)
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [offer, setOffer] = useState(INITIAL_OFFER);
  const [enquiries, setEnquiries] = useState([]);
  const [seoRows, setSeoRows] = useState(INITIAL_SEO);
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
  const [brandSettings, setBrandSettings] = useState(INITIAL_BRAND);

  // Admin UI State
  const [adminTab, setAdminTab] = useState('overview');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('All');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [showNewVideoForm, setShowNewVideoForm] = useState(false);
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoCategory, setNewVideoCategory] = useState('Beginner Yoga');
  const [newVideoDuration, setNewVideoDuration] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoThumb, setNewVideoThumb] = useState('');
  const [newVideoDesc, setNewVideoDesc] = useState('');

  // Derived Published Collections
  const publishedServices = useMemo(
    () => services.filter((s) => s.status === 'published'),
    [services]
  );
  const publishedPosts = useMemo(
    () => posts.filter((p) => p.status === 'published'),
    [posts]
  );
  const publishedVideos = useMemo(
    () => videos.filter((v) => v.status === 'published'),
    [videos]
  );

  // Close Classes dropdown & Video modal on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (classesDropdownRef.current && !classesDropdownRef.current.contains(e.target)) {
        setClassesDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setClassesDropdownOpen(false);
        setActiveVideoModal(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Navigation Helper
  const navigateTo = (route, ctx = null) => {
    setCurrentRoute(route);
    setActivePostSlug(null);
    setMobileMenuOpen(false);
    setClassesDropdownOpen(false);
    setMobileClassesOpen(false);
    setActiveVideoModal(null);
    if (ctx) {
      setEnquiryContext({
        format: ctx.format || 'home',
        program: ctx.program || 'Help me choose',
        offer: ctx.offer || null
      });
    } else if (route !== '/contact') {
      setEnquiryContext({ format: 'home', program: 'Help me choose', offer: null });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Firebase Auth Initialization
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth error:', err);
        setSyncError('Authentication unavailable — running in local preview mode.');
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 2. Real-Time Firestore Listeners & Auto-Seeding
  useEffect(() => {
    if (!user || !db) return;
    setDbConnected(true);
    setSyncError(null);

    const enquiriesCol = collection(db, 'artifacts', appId, 'public', 'data', 'enquiries');
    const unsubEnquiries = onSnapshot(
      enquiriesCol,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
        list.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        setEnquiries(list);
      },
      (err) => {
        console.error('Enquiries sync error:', err);
        setSyncError('Could not sync enquiries.');
      }
    );

    const servicesCol = collection(db, 'artifacts', appId, 'public', 'data', 'services');
    const unsubServices = onSnapshot(
      servicesCol,
      (snapshot) => {
        if (snapshot.empty) {
          INITIAL_SERVICES.forEach((srv, idx) => {
            setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'services', srv.id), {
              ...srv,
              order: idx
            }).catch((e) => console.error('Seed service error:', e));
          });
        } else {
          const list = snapshot.docs.map((d) => d.data());
          list.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
          setServices(list);
        }
      },
      (err) => console.error('Services sync error:', err)
    );

    const postsCol = collection(db, 'artifacts', appId, 'public', 'data', 'posts');
    const unsubPosts = onSnapshot(
      postsCol,
      (snapshot) => {
        if (snapshot.empty) {
          INITIAL_POSTS.forEach((post) => {
            setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'posts', post.id), post).catch((e) =>
              console.error('Seed post error:', e)
            );
          });
        } else {
          const list = snapshot.docs.map((d) => d.data());
          setPosts(list);
        }
      },
      (err) => console.error('Posts sync error:', err)
    );

    const videosCol = collection(db, 'artifacts', appId, 'public', 'data', 'videos');
    const unsubVideos = onSnapshot(
      videosCol,
      (snapshot) => {
        if (snapshot.empty) {
          INITIAL_VIDEOS.forEach((vid, idx) => {
            setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'videos', vid.id), {
              ...vid,
              order: idx
            }).catch((e) => console.error('Seed video error:', e));
          });
        } else {
          const list = snapshot.docs.map((d) => d.data());
          list.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
          setVideos(list);
        }
      },
      (err) => console.error('Videos sync error:', err)
    );

    const offerDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'offer');
    const unsubOffer = onSnapshot(
      offerDocRef,
      (snap) => {
        if (!snap.exists()) {
          setDoc(offerDocRef, INITIAL_OFFER).catch((e) => console.error('Seed offer error:', e));
        } else {
          setOffer(snap.data());
        }
      },
      (err) => console.error('Offer sync error:', err)
    );

    const seoDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'seo');
    const unsubSeo = onSnapshot(
      seoDocRef,
      (snap) => {
        if (!snap.exists()) {
          setDoc(seoDocRef, { rows: INITIAL_SEO }).catch((e) => console.error('Seed SEO error:', e));
        } else if (snap.data()?.rows) {
          setSeoRows(snap.data().rows);
        }
      },
      (err) => console.error('SEO sync error:', err)
    );

    const brandDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'brand');
    const unsubBrand = onSnapshot(
      brandDocRef,
      (snap) => {
        if (!snap.exists()) {
          setDoc(brandDocRef, INITIAL_BRAND).catch((e) => console.error('Seed brand error:', e));
        } else {
          setBrandSettings(snap.data());
        }
      },
      (err) => console.error('Brand sync error:', err)
    );

    const checklistDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'checklist');
    const unsubChecklist = onSnapshot(
      checklistDocRef,
      (snap) => {
        if (!snap.exists()) {
          setDoc(checklistDocRef, { items: INITIAL_CHECKLIST }).catch((e) => console.error('Seed checklist error:', e));
        } else if (snap.data()?.items) {
          setChecklist(snap.data().items);
        }
      },
      (err) => console.error('Checklist sync error:', err)
    );

    return () => {
      unsubEnquiries();
      unsubServices();
      unsubPosts();
      unsubVideos();
      unsubOffer();
      unsubSeo();
      unsubBrand();
      unsubChecklist();
    };
  }, [user]);

  // Update Document Title & Meta Description dynamically per route
  useEffect(() => {
    const matchedSeo = seoRows.find((r) => r.route === currentRoute);
    if (matchedSeo) {
      document.title = matchedSeo.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', matchedSeo.description);
    }
  }, [currentRoute, seoRows]);

  // Handlers
  const handleEnquirySubmit = async (record) => {
    const recordWithTs = { ...record, createdAtMs: Date.now() };
    setEnquiries((prev) => [recordWithTs, ...prev]);
    if (db && user) {
      try {
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'enquiries', record.id), recordWithTs);
      } catch (err) {
        console.error('Failed to persist enquiry:', err);
      }
    }
  };

  const handleAddTestEnquiry = async () => {
    const sample = {
      id: `HYC-TEST-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      name: 'Aarav Sharma (Test)',
      phone: '+91 98100 00000',
      email: 'test@example.com',
      format: 'Yoga at Home (Gurgaon)',
      program: 'Strength & Conditioning',
      localityOrTimezone: 'Sector 69, Gurugram',
      preferredTime: 'Morning 7:00 AM',
      message: 'Looking to start a regular strength and yoga routine twice a week.',
      sourcePage: 'Admin Test Fixture',
      offerAttribution: offer.enabled ? (offer.mode === 'promo' ? offer.promoHeading : offer.neutralHeading) : 'None',
      status: 'New',
      followUpDate: '',
      notes: [],
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      createdAtMs: Date.now()
    };
    setEnquiries((prev) => [sample, ...prev]);
    if (db && user) {
      try {
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'enquiries', sample.id), sample);
      } catch (err) {
        console.error('Failed to persist test enquiry:', err);
      }
    }
  };

  const handleExportCsv = () => {
    if (enquiries.length === 0) return;
    const sanitizeCell = (val) => {
      const str = String(val ?? '');
      const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
      return `"${neutralized.replace(/"/g, '""')}"`;
    };
    const headers = [
      'Reference ID',
      'Name',
      'Phone',
      'Email',
      'Format',
      'Program',
      'Locality / Time Zone',
      'Preferred Time',
      'Offer Attribution',
      'Source Page',
      'Status',
      'Follow-Up Date',
      'Created At'
    ];
    const rows = enquiries.map((e) => [
      e.id,
      e.name,
      e.phone,
      e.email,
      e.format,
      e.program,
      e.localityOrTimezone,
      e.preferredTime,
      e.offerAttribution,
      e.sourcePage,
      e.status,
      e.followUpDate,
      e.createdAt
    ]);
    const csvContent = [headers, ...rows].map((r) => r.map(sanitizeCell).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'harmony-yoga-classes-enquiries.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleServiceStatus = async (id) => {
    const target = services.find((s) => s.id === id);
    if (!target) return;
    const nextStatus = target.status === 'published' ? 'draft' : 'published';
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus } : s))
    );
    if (db && user) {
      try {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'services', id), { status: nextStatus });
      } catch (err) {
        console.error('Failed to update service status:', err);
      }
    }
  };

  const togglePostStatus = async (id) => {
    const target = posts.find((p) => p.id === id);
    if (!target) return;
    const nextStatus = target.status === 'published' ? 'draft' : 'published';
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: nextStatus } : p))
    );
    if (db && user) {
      try {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'posts', id), { status: nextStatus });
      } catch (err) {
        console.error('Failed to update post status:', err);
      }
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostTitle.trim()) return;
    const slug = newPostTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newPost = {
      id: `post-${Date.now()}`,
      slug,
      title: newPostTitle.trim(),
      excerpt: newPostExcerpt.trim() || 'Practical guidance from the Harmony Yoga Classes Journal.',
      body: newPostBody.trim() || 'Draft article content.',
      status: 'draft',
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    setPosts((prev) => [newPost, ...prev]);
    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostBody('');
    setShowNewPostForm(false);
    if (db && user) {
      try {
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'posts', newPost.id), newPost);
      } catch (err) {
        console.error('Failed to create post:', err);
      }
    }
  };

  const toggleVideoStatus = async (id) => {
    const target = videos.find((v) => v.id === id);
    if (!target) return;
    const nextStatus = target.status === 'published' ? 'draft' : 'published';
    setVideos((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: nextStatus } : v))
    );
    if (db && user) {
      try {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'videos', id), { status: nextStatus });
      } catch (err) {
        console.error('Failed to update video status:', err);
      }
    }
  };

  const handleCreateVideo = async (e) => {
    e.preventDefault();
    if (!newVideoTitle.trim() || !newVideoUrl.trim()) return;
    const newVid = {
      id: `vid-${Date.now()}`,
      title: newVideoTitle.trim(),
      category: newVideoCategory.trim() || 'Yoga Practice',
      duration: newVideoDuration.trim() || '05:00',
      description: newVideoDesc.trim() || 'Guided practice preview from Harmony Yoga Classes.',
      thumbnail: newVideoThumb.trim() || PHOTOS.hero,
      videoUrl: newVideoUrl.trim(),
      status: 'published',
      order: videos.length
    };
    setVideos((prev) => [...prev, newVid]);
    setNewVideoTitle('');
    setNewVideoCategory('Beginner Yoga');
    setNewVideoDuration('');
    setNewVideoUrl('');
    setNewVideoThumb('');
    setNewVideoDesc('');
    setShowNewVideoForm(false);
    if (db && user) {
      try {
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'videos', newVid.id), newVid);
      } catch (err) {
        console.error('Failed to save video:', err);
      }
    }
  };

  const handleDeleteVideo = async (id) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    if (db && user) {
      try {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'videos', id));
      } catch (err) {
        console.error('Failed to delete video:', err);
      }
    }
  };

  const updateEnquiryField = async (id, field, value) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
    if (db && user) {
      try {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'enquiries', id), { [field]: value });
      } catch (err) {
        console.error('Failed to update enquiry:', err);
      }
    }
  };

  const addEnquiryNote = async (id) => {
    if (!newNoteText.trim()) return;
    const target = enquiries.find((e) => e.id === id);
    if (!target) return;
    const nextNotes = [
      ...(target.notes || []),
      {
        id: Date.now(),
        text: newNoteText.trim(),
        at: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      }
    ];
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, notes: nextNotes } : e))
    );
    setNewNoteText('');
    if (db && user) {
      try {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'enquiries', id), { notes: nextNotes });
      } catch (err) {
        console.error('Failed to save note:', err);
      }
    }
  };

  const persistOffer = (nextOffer) => {
    setOffer(nextOffer);
    if (db && user) {
      setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'offer'), nextOffer).catch((e) =>
        console.error('Save offer error:', e)
      );
    }
  };

  const persistBrand = (nextBrand) => {
    setBrandSettings(nextBrand);
    if (db && user) {
      setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'brand'), nextBrand).catch((e) =>
        console.error('Save brand error:', e)
      );
    }
  };

  const persistSeoRows = (nextRows) => {
    setSeoRows(nextRows);
    if (db && user) {
      setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'seo'), { rows: nextRows }).catch((e) =>
        console.error('Save SEO error:', e)
      );
    }
  };

  const persistChecklist = (nextItems) => {
    setChecklist(nextItems);
    if (db && user) {
      setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'checklist'), { items: nextItems }).catch((e) =>
        console.error('Save checklist error:', e)
      );
    }
  };

  // ============================================================================
  // RENDER: ADMIN CMS VIEW
  // ============================================================================

  if (mode === 'admin') {
    const filteredEnquiries = enquiries.filter((e) => {
      const matchesStatus = enquiryStatusFilter === 'All' || e.status === enquiryStatusFilter;
      const q = enquirySearch.toLowerCase();
      const matchesSearch =
        !q ||
        (e.name || '').toLowerCase().includes(q) ||
        (e.phone || '').toLowerCase().includes(q) ||
        (e.email || '').toLowerCase().includes(q) ||
        (e.localityOrTimezone || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });

    const selectedEnquiry = enquiries.find((e) => e.id === selectedEnquiryId);

    const kpis = [
      { label: 'Total Enquiries', value: enquiries.length },
      { label: 'New', value: enquiries.filter((e) => e.status === 'New').length },
      { label: 'Contacted / Qualified', value: enquiries.filter((e) => ['Contacted', 'Qualified'].includes(e.status)).length },
      { label: 'Booked (Manual)', value: enquiries.filter((e) => e.status === 'Booked').length },
      { label: 'Published Services', value: publishedServices.length },
      { label: 'Draft Services', value: services.length - publishedServices.length }
    ];

    const navItems = [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'enquiries', label: 'Enquiries', icon: Inbox, badge: enquiries.filter((e) => e.status === 'New').length },
      { id: 'services', label: 'Services & Pages', icon: Layers },
      { id: 'videos', label: 'Videos', icon: Film },
      { id: 'offers', label: 'Offers (After-Hero)', icon: Tag },
      { id: 'journal', label: 'Journal (Blog)', icon: BookOpen },
      { id: 'seo', label: 'SEO & Settings', icon: Settings }
    ];

    return (
      <div className="min-h-screen bg-[#FAF8F3] text-[#171B18] flex flex-col">
        <header className="sticky top-0 z-30 bg-[#171B18] text-white border-b border-white/10 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-2 text-white shrink-0">
              <BrandMark className="w-6 h-6 text-[#C64F14]" />
              <span style={{ fontFamily: 'Georgia, serif' }} className="text-base sm:text-lg tracking-wide font-semibold">
                {brandSettings.brandName}
              </span>
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-[#184D36] text-emerald-100 font-medium shrink-0">
              Admin
            </span>
            <span
              className={`hidden md:inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full border ${
                dbConnected && user
                  ? 'bg-emerald-950/60 text-emerald-200 border-emerald-700/60'
                  : 'bg-amber-950/60 text-amber-200 border-amber-700/60'
              }`}
              title={user ? `Session UID: ${user.uid}` : 'Connecting to cloud database...'}
            >
              {dbConnected && user ? <Cloud className="w-3.5 h-3.5" /> : <CloudOff className="w-3.5 h-3.5" />}
              {dbConnected && user ? 'Live DB Synced' : 'Local Preview Mode'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMode('public')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
          >
            <Eye className="w-4 h-4" />
            View Public Site
          </button>
        </header>

        {syncError && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{syncError}</span>
          </div>
        )}

        <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
          {/* Admin Sidebar */}
          <aside className="w-full md:w-64 shrink-0 bg-white border-b md:border-b-0 md:border-r border-neutral-200 p-3 sm:p-4">
            <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible" aria-label="Admin sections">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = adminTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAdminTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#EEF4EF] text-[#184D36]'
                        : 'text-neutral-600 hover:bg-[#FAF8F3] hover:text-[#171B18]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-[#C64F14] text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Admin Main Panel */}
          <main className="flex-1 p-4 sm:p-8 min-w-0">
            {adminTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                    CMS Overview
                  </EditorialHeading>
                  <p className="text-sm text-neutral-600 mt-1">
                    Manage Harmony Yoga Classes content, enquiries, after-hero offers, and launch readiness.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {kpis.map((kpi) => (
                    <div key={kpi.label} className="bg-white rounded-xl border border-neutral-200 p-4">
                      <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                        {kpi.label}
                      </p>
                      <p className="text-2xl font-semibold text-[#171B18] mt-1.5">{kpi.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl border border-neutral-200 p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-base font-semibold text-[#184D36]">Launch Readiness Checklist</h2>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Track unresolved owner facts and infrastructure before production deployment.
                      </p>
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-neutral-200">
                      {checklist.filter((c) => c.done).length} / {checklist.length} Complete
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {checklist.map((item) => (
                      <label key={item.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#FAF8F3] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.done}
                          onChange={() =>
                            persistChecklist(
                              checklist.map((c) => (c.id === item.id ? { ...c, done: !c.done } : c))
                            )
                          }
                          className="w-4 h-4 accent-[#184D36] rounded"
                        />
                        <span className={`text-sm ${item.done ? 'line-through text-neutral-400' : 'text-[#171B18]'}`}>
                          {item.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {adminTab === 'enquiries' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                      Class Enquiries
                    </EditorialHeading>
                    <p className="text-sm text-neutral-600 mt-1">
                      Submissions from the public site appear here immediately.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleAddTestEnquiry}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-medium text-[#171B18] hover:bg-neutral-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Test Enquiry
                    </button>
                    <button
                      type="button"
                      disabled={enquiries.length === 0}
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#184D36] text-white text-xs font-medium hover:bg-[#133d2b] disabled:opacity-40"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      placeholder="Search by name, phone, email, or locality..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#184D36]"
                    />
                  </div>
                  <select
                    value={enquiryStatusFilter}
                    onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#184D36]"
                  >
                    <option value="All">All Statuses</option>
                    {['New', 'Contacted', 'Qualified', 'Trial Requested', 'Booked', 'Closed', 'Spam'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <div className="bg-white rounded-xl border border-neutral-200 p-10 text-center">
                    <Inbox className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
                    <p className="text-sm font-medium text-[#171B18]">No enquiries yet</p>
                    <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                      Submit the enquiry form on the public website or click "Add Test Enquiry" above to test the workflow.
                    </p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-neutral-200 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#FAF8F3] border-b border-neutral-200 text-xs uppercase text-neutral-500">
                        <tr>
                          <th className="px-4 py-3 font-medium">Name &amp; Phone</th>
                          <th className="px-4 py-3 font-medium">Format &amp; Program</th>
                          <th className="px-4 py-3 font-medium">Locality / TZ</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                          <th className="px-4 py-3 font-medium">Created</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {filteredEnquiries.map((enq) => (
                          <tr
                            key={enq.id}
                            onClick={() => setSelectedEnquiryId(enq.id)}
                            className={`cursor-pointer hover:bg-[#FAF8F3] transition-colors ${
                              selectedEnquiryId === enq.id ? 'bg-[#EEF4EF]/60' : ''
                            }`}
                          >
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#171B18]">{enq.name}</div>
                              <div className="text-xs text-neutral-500">{enq.phone}</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-[#171B18]">{enq.format}</div>
                              <div className="text-xs text-neutral-500">{enq.program}</div>
                            </td>
                            <td className="px-4 py-3 text-neutral-700">{enq.localityOrTimezone}</td>
                            <td className="px-4 py-3"><StatusBadge status={enq.status} /></td>
                            <td className="px-4 py-3 text-xs text-neutral-500 whitespace-nowrap">{enq.createdAt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {selectedEnquiry && (
                  <div className="bg-white rounded-xl border border-[#184D36]/30 p-5 sm:p-6 space-y-5">
                    <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
                      <div>
                        <span className="text-xs font-mono text-neutral-500">{selectedEnquiry.id}</span>
                        <h3 className="text-lg font-semibold text-[#184D36]">{selectedEnquiry.name}</h3>
                        <p className="text-sm text-neutral-600">
                          {selectedEnquiry.phone} {selectedEnquiry.email && `· ${selectedEnquiry.email}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedEnquiryId(null)}
                        className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="block text-xs text-neutral-500">Format &amp; Program</span>
                        <span className="font-medium">{selectedEnquiry.format} — {selectedEnquiry.program}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-neutral-500">Locality / Time Zone</span>
                        <span className="font-medium">{selectedEnquiry.localityOrTimezone}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-neutral-500">Offer Attribution</span>
                        <span className="font-medium">{selectedEnquiry.offerAttribution}</span>
                      </div>
                    </div>

                    {selectedEnquiry.message && (
                      <div className="bg-[#FAF8F3] p-3.5 rounded-lg text-sm text-[#171B18]">
                        <span className="block text-xs text-neutral-500 mb-1">Client Message</span>
                        {selectedEnquiry.message}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Status</label>
                        <select
                          value={selectedEnquiry.status}
                          onChange={(e) => updateEnquiryField(selectedEnquiry.id, 'status', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm bg-white"
                        >
                          {['New', 'Contacted', 'Qualified', 'Trial Requested', 'Booked', 'Closed', 'Spam'].map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Next Follow-Up Date</label>
                        <input
                          type="date"
                          value={selectedEnquiry.followUpDate || ''}
                          onChange={(e) => updateEnquiryField(selectedEnquiry.id, 'followUpDate', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-100">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                        Internal Notes (Never Public)
                      </h4>
                      <div className="space-y-2 mb-3">
                        {(!selectedEnquiry.notes || selectedEnquiry.notes.length === 0) ? (
                          <p className="text-xs text-neutral-400">No internal notes yet.</p>
                        ) : (
                          selectedEnquiry.notes.map((n) => (
                            <div key={n.id} className="text-sm bg-neutral-50 border border-neutral-200 rounded-lg p-2.5 flex justify-between gap-2">
                              <span>{n.text}</span>
                              <span className="text-xs text-neutral-400 shrink-0">{n.at}</span>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          placeholder="Add an internal follow-up note..."
                          className="flex-1 px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => addEnquiryNote(selectedEnquiry.id)}
                          className="px-4 py-2 rounded-lg bg-[#184D36] text-white text-sm font-medium hover:bg-[#133d2b]"
                        >
                          Add Note
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {adminTab === 'services' && (
              <div className="space-y-6">
                <div>
                  <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                    Services &amp; Program Publishing
                  </EditorialHeading>
                  <p className="text-sm text-neutral-600 mt-1">
                    Toggling Published/Draft immediately updates the public Homepage Program Cards, Classes Directory, and Enquiry Form dropdown.
                  </p>
                </div>

                <div className="space-y-3">
                  {services.map((srv) => (
                    <div
                      key={srv.id}
                      className="bg-white rounded-xl border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={srv.image}
                          alt={srv.imageAlt}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#EEF4EF]"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h3 className="font-semibold text-[#171B18]">{srv.name}</h3>
                            <StatusBadge status={srv.status} />
                            {srv.category === 'specialist' && (
                              <span className="text-xs text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                                Specialist / Group
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-neutral-600">{srv.shortDesc}</p>
                          {srv.reviewNote && (
                            <p className="text-xs text-amber-800 bg-amber-50 inline-block px-2 py-0.5 rounded mt-1">
                              Review note: {srv.reviewNote}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleServiceStatus(srv.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                          srv.status === 'published'
                            ? 'border border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                            : 'bg-[#184D36] text-white hover:bg-[#133d2b]'
                        }`}
                      >
                        {srv.status === 'published' ? 'Unpublish to Draft' : 'Approve & Publish'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'videos' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                      Practice &amp; Class Videos
                    </EditorialHeading>
                    <p className="text-sm text-neutral-600 mt-1">
                      Add YouTube, Vimeo, or MP4 links to showcase guided previews on the public Homepage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNewVideoForm(!showNewVideoForm)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#184D36] text-white text-xs font-medium hover:bg-[#133d2b]"
                  >
                    <Plus className="w-4 h-4" />
                    Add Video
                  </button>
                </div>

                {showNewVideoForm && (
                  <form onSubmit={handleCreateVideo} className="bg-white rounded-xl border border-neutral-200 p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-[#184D36]">Add Practice Video</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={newVideoTitle}
                        onChange={(e) => setNewVideoTitle(e.target.value)}
                        placeholder="Video title *"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                      />
                      <input
                        type="url"
                        required
                        value={newVideoUrl}
                        onChange={(e) => setNewVideoUrl(e.target.value)}
                        placeholder="YouTube, Vimeo, or MP4 URL *"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                      />
                      <input
                        type="text"
                        value={newVideoCategory}
                        onChange={(e) => setNewVideoCategory(e.target.value)}
                        placeholder="Category (e.g., Beginner Yoga)"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                      />
                      <input
                        type="text"
                        value={newVideoDuration}
                        onChange={(e) => setNewVideoDuration(e.target.value)}
                        placeholder="Duration (e.g., 06:30)"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                      />
                    </div>
                    <input
                      type="url"
                      value={newVideoThumb}
                      onChange={(e) => setNewVideoThumb(e.target.value)}
                      placeholder="Custom thumbnail image URL (optional)"
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={newVideoDesc}
                      onChange={(e) => setNewVideoDesc(e.target.value)}
                      placeholder="Short description of what viewers will see..."
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 rounded-lg bg-[#184D36] text-white text-xs font-medium">
                        Save &amp; Publish Video
                      </button>
                      <button type="button" onClick={() => setShowNewVideoForm(false)} className="px-4 py-2 rounded-lg border border-neutral-300 text-xs">
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="bg-white rounded-xl border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-[#EEF4EF]">
                          <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover" />
                          <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded">
                            {vid.duration}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-[#171B18]">{vid.title}</h3>
                            <StatusBadge status={vid.status} />
                            <span className="text-xs text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                              {vid.category}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-600">{vid.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleVideoStatus(vid.id)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                            vid.status === 'published'
                              ? 'border border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                              : 'bg-[#184D36] text-white hover:bg-[#133d2b]'
                          }`}
                        >
                          {vid.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${vid.title}`}
                          onClick={() => handleDeleteVideo(vid.id)}
                          className="p-2 rounded-lg border border-neutral-200 text-neutral-500 hover:text-red-600 hover:border-red-200 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'offers' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                    After-Hero Offer Banner
                  </EditorialHeading>
                  <p className="text-sm text-neutral-600 mt-1">
                    Renders immediately after the Hero on the public Homepage. Changes save automatically to the database.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-neutral-200 p-5 sm:p-6 space-y-5">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="block text-sm font-medium text-[#171B18]">Enable After-Hero Banner</span>
                      <span className="block text-xs text-neutral-500">Show banner directly beneath the homepage hero</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={offer.enabled}
                      onChange={(e) => persistOffer({ ...offer, enabled: e.target.checked })}
                      className="w-5 h-5 accent-[#184D36]"
                    />
                  </label>

                  <div className="border-t border-neutral-100 pt-4">
                    <span className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2">
                      Banner Mode
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => persistOffer({ ...offer, mode: 'neutral' })}
                        className={`p-3 rounded-lg border text-left text-sm ${
                          offer.mode === 'neutral'
                            ? 'border-[#184D36] bg-[#EEF4EF] font-medium text-[#184D36]'
                            : 'border-neutral-200 text-neutral-600'
                        }`}
                      >
                        Neutral Introductory Banner
                      </button>
                      <button
                        type="button"
                        onClick={() => persistOffer({ ...offer, mode: 'promo' })}
                        className={`p-3 rounded-lg border text-left text-sm ${
                          offer.mode === 'promo'
                            ? 'border-[#C64F14] bg-orange-50 font-medium text-[#C64F14]'
                            : 'border-neutral-200 text-neutral-600'
                        }`}
                      >
                        Scheduled Promotional Offer
                      </button>
                    </div>
                  </div>

                  {offer.mode === 'neutral' ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Heading</label>
                        <input
                          type="text"
                          value={offer.neutralHeading}
                          onChange={(e) => persistOffer({ ...offer, neutralHeading: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Body Copy</label>
                        <textarea
                          rows={2}
                          value={offer.neutralBody}
                          onChange={(e) => persistOffer({ ...offer, neutralBody: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">CTA Label</label>
                        <input
                          type="text"
                          value={offer.neutralCta}
                          onChange={(e) => persistOffer({ ...offer, neutralCta: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Promotional Heading</label>
                        <input
                          type="text"
                          value={offer.promoHeading}
                          onChange={(e) => persistOffer({ ...offer, promoHeading: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={offer.promoBody}
                          onChange={(e) => persistOffer({ ...offer, promoBody: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">CTA Label</label>
                        <input
                          type="text"
                          value={offer.promoCta}
                          onChange={(e) => persistOffer({ ...offer, promoCta: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600 mb-1">Terms</label>
                        <input
                          type="text"
                          value={offer.promoTerms}
                          onChange={(e) => persistOffer({ ...offer, promoTerms: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {adminTab === 'journal' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                      The Harmony Yoga Classes Journal
                    </EditorialHeading>
                    <p className="text-sm text-neutral-600 mt-1">
                      4 editorial briefs are seeded as drafts. Publish any article to make it visible on the public Journal page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNewPostForm(!showNewPostForm)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#184D36] text-white text-xs font-medium hover:bg-[#133d2b]"
                  >
                    <Plus className="w-4 h-4" />
                    New Draft
                  </button>
                </div>

                {showNewPostForm && (
                  <form onSubmit={handleCreatePost} className="bg-white rounded-xl border border-neutral-200 p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-[#184D36]">Create Journal Draft</h3>
                    <input
                      type="text"
                      required
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="Article title"
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newPostExcerpt}
                      onChange={(e) => setNewPostExcerpt(e.target.value)}
                      placeholder="Short excerpt"
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                    <textarea
                      rows={4}
                      value={newPostBody}
                      onChange={(e) => setNewPostBody(e.target.value)}
                      placeholder="Article body..."
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 rounded-lg bg-[#184D36] text-white text-xs font-medium">
                        Save Draft
                      </button>
                      <button type="button" onClick={() => setShowNewPostForm(false)} className="px-4 py-2 rounded-lg border border-neutral-300 text-xs">
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {posts.map((post) => (
                    <div key={post.id} className="bg-white rounded-xl border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="font-semibold text-[#171B18]">{post.title}</h3>
                          <StatusBadge status={post.status} />
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">{post.excerpt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePostStatus(post.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-medium shrink-0 ${
                          post.status === 'published'
                            ? 'border border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                            : 'bg-[#184D36] text-white hover:bg-[#133d2b]'
                        }`}
                      >
                        {post.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'seo' && (
              <div className="space-y-8">
                <div>
                  <EditorialHeading as="h1" className="text-2xl font-semibold text-[#184D36]">
                    SEO &amp; Brand Settings
                  </EditorialHeading>
                  <p className="text-sm text-neutral-600 mt-1">
                    Leave unconfirmed contact fields blank; public phone/WhatsApp links remain hidden until configured.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-neutral-200 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">Brand Name</label>
                    <input
                      type="text"
                      value={brandSettings.brandName}
                      onChange={(e) => persistBrand({ ...brandSettings, brandName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">Footer Tagline</label>
                    <input
                      type="text"
                      value={brandSettings.tagline}
                      onChange={(e) => persistBrand({ ...brandSettings, tagline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">Verified Phone (optional)</label>
                    <input
                      type="text"
                      value={brandSettings.phone}
                      onChange={(e) => persistBrand({ ...brandSettings, phone: e.target.value })}
                      placeholder="Hidden publicly until entered"
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">Business Email (optional)</label>
                    <input
                      type="email"
                      value={brandSettings.email}
                      onChange={(e) => persistBrand({ ...brandSettings, email: e.target.value })}
                      placeholder="Hidden publicly until entered"
                      className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-neutral-200 overflow-x-auto">
                  <div className="p-4 border-b border-neutral-200">
                    <h2 className="text-sm font-semibold text-[#184D36]">Page Metadata Mapping</h2>
                  </div>
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#FAF8F3] border-b border-neutral-200 text-xs uppercase text-neutral-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Page</th>
                        <th className="px-4 py-3 font-medium">SEO Title</th>
                        <th className="px-4 py-3 font-medium">Meta Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {seoRows.map((row, idx) => (
                        <tr key={row.route}>
                          <td className="px-4 py-3 font-medium whitespace-nowrap">
                            {row.page}
                            <span className="block text-xs text-neutral-400 font-mono">{row.route}</span>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={row.title}
                              onChange={(e) => {
                                const updated = [...seoRows];
                                updated[idx] = { ...row, title: e.target.value };
                                persistSeoRows(updated);
                              }}
                              className="w-full min-w-[200px] px-2.5 py-1.5 rounded border border-neutral-200 text-xs"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={row.description}
                              onChange={(e) => {
                                const updated = [...seoRows];
                                updated[idx] = { ...row, description: e.target.value };
                                persistSeoRows(updated);
                              }}
                              className="w-full min-w-[260px] px-2.5 py-1.5 rounded border border-neutral-200 text-xs"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: PUBLIC WEBSITE VIEW
  // ============================================================================

  const activeServiceDetail = services.find((s) => `/${s.slug}` === currentRoute && s.status === 'published');
  const activeFormatDetail = FORMAT_PAGES[currentRoute.replace('/', '')];

  const publicNav = [
    { label: 'Home', route: '/' },
    { label: 'Classes', route: '/yoga-classes' },
    { label: 'About', route: '/about' },
    { label: 'Plans', route: '/plans' },
    { label: 'Journal', route: '/blog' },
    { label: 'Contact', route: '/contact' }
  ];

  return (
    <div className="min-h-screen bg-white text-[#171B18] flex flex-col selection:bg-[#EEF4EF] selection:text-[#184D36]">
      <ReadingProgressBar />

      {/* Sticky Frosted-Glass Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2.5 text-[#184D36] focus:outline-none group"
          >
            <BrandMark className="w-7 h-7 text-[#C64F14] transition-transform duration-300 group-hover:scale-105 shrink-0" />
            <span
              style={{ fontFamily: 'Georgia, serif' }}
              className="text-lg sm:text-xl font-semibold tracking-tight text-[#184D36]"
            >
              {brandSettings.brandName}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {publicNav.map((item) => {
              if (item.route === '/yoga-classes') {
                const isClassesActive =
                  currentRoute === '/yoga-classes' ||
                  Boolean(activeServiceDetail) ||
                  Boolean(activeFormatDetail);
                return (
                  <div
                    key={item.route}
                    ref={classesDropdownRef}
                    className="relative"
                    onMouseEnter={() => setClassesDropdownOpen(true)}
                    onMouseLeave={() => setClassesDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={classesDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setClassesDropdownOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors ${
                        isClassesActive
                          ? 'text-[#184D36] underline underline-offset-8 decoration-2'
                          : 'text-[#171B18]/80 hover:text-[#184D36]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          classesDropdownOpen ? 'rotate-180 text-[#C64F14]' : ''
                        }`}
                      />
                    </button>

                    {classesDropdownOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50">
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl p-5 grid grid-cols-12 gap-5">
                          {/* Formats Column */}
                          <div className="col-span-5 space-y-2 border-r border-neutral-100 pr-4">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C64F14] px-2">
                              Delivery Formats
                            </p>
                            <button
                              type="button"
                              onClick={() => navigateTo('/yoga-at-home-gurgaon')}
                              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#EEF4EF] transition-colors group"
                            >
                              <span className="block text-sm font-medium text-[#184D36] group-hover:text-[#C64F14]">
                                Yoga at Home (Gurgaon)
                              </span>
                              <span className="block text-xs text-neutral-500">
                                In-person at your space
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateTo('/online-yoga-classes')}
                              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#EEF4EF] transition-colors group"
                            >
                              <span className="block text-sm font-medium text-[#184D36] group-hover:text-[#C64F14]">
                                Live Online Classes
                              </span>
                              <span className="block text-xs text-neutral-500">
                                Real-time video guidance
                              </span>
                            </button>
                            <div className="pt-2 border-t border-neutral-100">
                              <button
                                type="button"
                                onClick={() => navigateTo('/yoga-classes')}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#184D36] hover:text-[#C64F14] transition-colors"
                              >
                                View All Classes <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Published Programs Column */}
                          <div className="col-span-7 space-y-1.5">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C64F14] px-2 mb-1">
                              Programs &amp; Training
                            </p>
                            <div className="grid grid-cols-1 gap-0.5 max-h-72 overflow-y-auto pr-1">
                              {publishedServices.map((srv) => (
                                <button
                                  key={srv.id}
                                  type="button"
                                  onClick={() => navigateTo(`/${srv.slug}`)}
                                  className={`w-full text-left px-2.5 py-2 rounded-xl text-sm transition-colors flex items-center justify-between group ${
                                    currentRoute === `/${srv.slug}`
                                      ? 'bg-[#EEF4EF] text-[#184D36] font-medium'
                                      : 'text-[#171B18]/85 hover:bg-[#FAF8F3] hover:text-[#184D36]'
                                  }`}
                                >
                                  <span>{srv.name}</span>
                                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#C64F14] group-hover:translate-x-0.5 transition-all" />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`text-sm font-medium transition-colors ${
                    currentRoute === item.route
                      ? 'text-[#184D36] underline underline-offset-8 decoration-2'
                      : 'text-[#171B18]/80 hover:text-[#184D36]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('/contact')}
              className="hidden sm:inline-flex items-center px-4 py-2.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium transition-colors shadow-sm"
            >
              Enquire About Classes
            </button>
            <button
              type="button"
              onClick={() => setMode('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-neutral-300 bg-[#FAF8F3] hover:bg-[#EEF4EF] text-xs font-medium text-[#184D36] transition-colors"
              title="Open live Admin CMS"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin CMS</span>
              <span className="sm:hidden">Admin</span>
            </button>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#171B18] hover:bg-neutral-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-200 px-4 py-4 space-y-1.5 shadow-lg max-h-[80vh] overflow-y-auto">
            {publicNav.map((item) => {
              if (item.route === '/yoga-classes') {
                return (
                  <div key={item.route} className="space-y-1">
                    <button
                      type="button"
                      aria-expanded={mobileClassesOpen}
                      onClick={() => setMobileClassesOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium ${
                        currentRoute === '/yoga-classes' || activeServiceDetail || activeFormatDetail
                          ? 'bg-[#EEF4EF] text-[#184D36]'
                          : 'text-[#171B18] hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileClassesOpen ? 'rotate-180 text-[#C64F14]' : ''
                        }`}
                      />
                    </button>

                    {mobileClassesOpen && (
                      <div className="pl-3 pr-1 py-1.5 space-y-1 border-l-2 border-[#EEF4EF] ml-3">
                        <button
                          type="button"
                          onClick={() => navigateTo('/yoga-classes')}
                          className="block w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#C64F14] hover:bg-[#FAF8F3]"
                        >
                          All Classes Directory →
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('/yoga-at-home-gurgaon')}
                          className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#171B18] hover:bg-[#FAF8F3]"
                        >
                          Yoga at Home (Gurgaon)
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('/online-yoga-classes')}
                          className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#171B18] hover:bg-[#FAF8F3]"
                        >
                          Live Online Classes
                        </button>
                        <div className="pt-1 border-t border-neutral-100">
                          {publishedServices.map((srv) => (
                            <button
                              key={srv.id}
                              type="button"
                              onClick={() => navigateTo(`/${srv.slug}`)}
                              className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#171B18]/85 hover:bg-[#FAF8F3]"
                            >
                              {srv.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
                    currentRoute === item.route
                      ? 'bg-[#EEF4EF] text-[#184D36]'
                      : 'text-[#171B18] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigateTo('/contact')}
              className="w-full mt-2 px-4 py-3 rounded-xl bg-[#C64F14] text-white text-sm font-medium text-center"
            >
              Enquire About Classes
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        {/* ================= HOME PAGE ================= */}
        {currentRoute === '/' && (
          <>
            {/* 1. EDITORIAL SPLIT HERO */}
            <section className="bg-[#FAF8F3] border-b border-neutral-200/80 py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <Reveal variant="slide-left" className="lg:col-span-6 space-y-6 text-left">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF4EF] border border-[#184D36]/15 text-xs font-semibold tracking-[0.16em] uppercase text-[#184D36]">
                    HARMONY YOGA CLASSES · AT HOME &amp; ONLINE
                  </span>
                  <EditorialHeading as="h1" className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#184D36] leading-[1.12]">
                    Yoga Classes in Gurgaon, With Space for You
                  </EditorialHeading>
                  <p className="text-base sm:text-lg text-[#171B18]/85 leading-relaxed">
                    A quieter start to the morning. Time to move after a long day. A practice you can return to. Harmony Yoga Classes offers yoga classes at home in Gurgaon and live online sessions, so you can begin in a setting that feels comfortable.
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={() => navigateTo('/contact')}
                      className="px-7 py-3.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white font-medium text-sm transition-all shadow-sm hover:shadow"
                    >
                      Enquire About Classes
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('/yoga-classes')}
                      className="px-7 py-3.5 rounded-xl border border-[#184D36] text-[#184D36] hover:bg-[#EEF4EF] font-medium text-sm transition-colors"
                    >
                      Explore Our Classes
                    </button>
                  </div>
                  <p className="text-sm text-neutral-600 pt-1">
                    Tell us your goals, preferred format, and availability. We’ll help you explore the next step.
                  </p>
                </Reveal>

                <Reveal variant="slide-right" delay={120} className="lg:col-span-6">
                  <div className="relative">
                    <EditorialPhoto
                      src={PHOTOS.hero}
                      alt="Calm yoga practice in a sunlit space"
                      aspect="aspect-[4/3] sm:aspect-[5/4]"
                      className="shadow-xl"
                    />
                    <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-6 bg-white/90 backdrop-blur-md border border-neutral-200/80 rounded-2xl px-4 py-3 shadow-lg">
                      <div className="w-9 h-9 rounded-xl bg-[#EEF4EF] text-[#184D36] flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <span className="block font-semibold text-[#184D36]">At Home in Gurgaon &amp; Live Online</span>
                        <span className="text-neutral-600">Personalised starting point · No studio commute</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* 2. OFFER BLOCK (IMMEDIATELY AFTER HERO) */}
            {offer.enabled && (
              <section className="bg-[#EEF4EF] border-b border-[#184D36]/15 py-9 px-4 sm:px-6">
                <Reveal variant="fade-up" className="max-w-6xl mx-auto">
                  <div className="bg-white/75 backdrop-blur-sm rounded-3xl border border-[#184D36]/15 p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <img
                        src={PHOTOS.offer}
                        alt="Peaceful morning yoga atmosphere"
                        className="hidden sm:block w-20 h-20 rounded-2xl object-cover shrink-0 shadow-sm"
                      />
                      <div className="max-w-2xl">
                        <EditorialHeading as="h2" className="text-xl sm:text-2xl font-semibold text-[#184D36]">
                          {offer.mode === 'promo' ? offer.promoHeading : offer.neutralHeading}
                        </EditorialHeading>
                        <p className="text-sm sm:text-base text-[#171B18]/85 mt-1 leading-relaxed">
                          {offer.mode === 'promo' ? offer.promoBody : offer.neutralBody}
                        </p>
                        {offer.mode === 'promo' && offer.promoTerms && (
                          <p className="text-xs text-neutral-600 mt-1.5">{offer.promoTerms}</p>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('/contact', {
                          offer: offer.mode === 'promo' ? offer.promoHeading : offer.neutralHeading
                        })
                      }
                      className="shrink-0 w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#184D36] hover:bg-[#133d2b] text-white text-sm font-medium transition-colors shadow-sm"
                    >
                      {offer.mode === 'promo' ? offer.promoCta : offer.neutralCta}
                    </button>
                  </div>
                </Reveal>
              </section>
            )}

            {/* 3. ZIG-ZAG 1: INTRODUCTION */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <Reveal variant="slide-left" className="lg:col-span-6">
                  <EditorialPhoto
                    src={PHOTOS.intro}
                    alt="Mindful yoga practice fitting naturally into daily life"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-6 space-y-5">
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36] leading-tight">
                    A Yoga Practice That Fits the Life You Have
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Some days, finding an hour for yourself feels like the hardest part. Other days, you have the time but are unsure how to begin.
                  </p>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Harmony Yoga Classes brings the starting point closer: yoga at your home or guidance through a live online class. Whether you are exploring yoga for the first time or returning after a break, you can tell us what you hope to work on and what would make attending feel manageable.
                  </p>
                  <p className="text-base font-medium text-[#184D36] leading-relaxed">
                    You do not have to arrive with a perfect routine. Begin by finding a class you can make room for.
                  </p>
                </Reveal>
              </div>
            </section>

            {/* 4. ZIG-ZAG 2 & 3: FORMAT SHOWCASE */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F3] border-y border-neutral-200/80">
              <div className="max-w-6xl mx-auto space-y-20">
                <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C64F14] mb-2">
                    DELIVERY FORMATS
                  </p>
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    Choose Where You Want to Practise
                  </EditorialHeading>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <Reveal variant="slide-left" className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF4EF] text-[#184D36] flex items-center justify-center">
                      <Home className="w-5 h-5" />
                    </div>
                    <EditorialHeading as="h3" className="text-2xl sm:text-3xl font-semibold text-[#184D36]">
                      Yoga at Home in Gurgaon
                    </EditorialHeading>
                    <p className="text-base text-[#171B18]/85 leading-relaxed">
                      Explore classes in your own space, with no extra journey before or after the session. Share your locality and preferred time so we can confirm availability.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('/yoga-at-home-gurgaon')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#184D36] hover:bg-[#133d2b] text-white text-sm font-medium transition-colors"
                    >
                      Explore Home Yoga <ArrowRight className="w-4 h-4" />
                    </button>
                  </Reveal>
                  <Reveal variant="slide-right" delay={100} className="lg:col-span-7 order-1 lg:order-2">
                    <EditorialPhoto
                      src={PHOTOS.homeYoga}
                      alt="Yoga at home in a bright, calm living space"
                      aspect="aspect-[16/10]"
                    />
                  </Reveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <Reveal variant="slide-left" className="lg:col-span-7">
                    <EditorialPhoto
                      src={PHOTOS.onlineYoga}
                      alt="Live online yoga session from a quiet room"
                      aspect="aspect-[16/10]"
                    />
                  </Reveal>
                  <Reveal variant="slide-right" delay={100} className="lg:col-span-5 space-y-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF4EF] text-[#184D36] flex items-center justify-center">
                      <Video className="w-5 h-5" />
                    </div>
                    <EditorialHeading as="h3" className="text-2xl sm:text-3xl font-semibold text-[#184D36]">
                      Live Online Yoga Classes
                    </EditorialHeading>
                    <p className="text-base text-[#171B18]/85 leading-relaxed">
                      Join from a comfortable space with an internet connection. Ask about the class format, schedule, and setup before choosing a session.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('/online-yoga-classes')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#184D36] hover:bg-[#133d2b] text-white text-sm font-medium transition-colors"
                    >
                      Explore Online Classes <ArrowRight className="w-4 h-4" />
                    </button>
                  </Reveal>
                </div>
              </div>
            </section>

            {/* 5. INTERACTIVE PHOTO PROGRAM CARDS */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
              <div className="max-w-6xl mx-auto">
                <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C64F14] mb-2">
                    PROGRAMS
                  </p>
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    What Would You Like to Make Time For?
                  </EditorialHeading>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {publishedServices.map((srv, idx) => (
                    <Reveal key={srv.id} variant="fade-up" delay={(idx % 3) * 80}>
                      <div
                        onClick={() => navigateTo(`/${srv.slug}`)}
                        className="group cursor-pointer h-full rounded-3xl border border-neutral-200 hover:border-[#184D36]/40 bg-white hover:bg-[#FAF8F3] overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#EEF4EF]">
                          <img
                            src={srv.image}
                            alt={srv.imageAlt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <EditorialHeading as="h3" className="text-lg font-semibold text-[#184D36] mb-2 group-hover:text-[#C64F14] transition-colors">
                              {srv.name}
                            </EditorialHeading>
                            <p className="text-sm text-[#171B18]/80 leading-relaxed mb-5">
                              {srv.shortDesc}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#184D36] group-hover:text-[#C64F14] transition-colors">
                            Explore program <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => navigateTo('/contact', { program: 'Help me choose' })}
                    className="px-7 py-3.5 rounded-xl border border-[#184D36] text-[#184D36] hover:bg-[#EEF4EF] text-sm font-medium transition-colors"
                  >
                    Help Me Choose a Class
                  </button>
                </div>
              </div>
            </section>

            {/* 6. INTERACTIVE BREATHING WIDGET */}
            <section className="py-8 sm:py-12 px-4 sm:px-6 bg-white">
              <Reveal variant="scale-in" className="max-w-6xl mx-auto">
                <GuidedBreathingWidget />
              </Reveal>
            </section>

            {/* 6B. PRACTICE & CLASS VIDEOS SECTION */}
            {publishedVideos.length > 0 && (
              <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F3] border-t border-neutral-200/80">
                <div className="max-w-6xl mx-auto">
                  <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C64F14] mb-2">
                      PRACTICE PREVIEWS
                    </p>
                    <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                      Watch &amp; Get a Feel for the Practice
                    </EditorialHeading>
                    <p className="text-base text-[#171B18]/80 mt-3 leading-relaxed">
                      Explore short, calm previews of our yoga, mobility, strength, and guided breathing sessions before you enquire.
                    </p>
                  </Reveal>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {publishedVideos.map((vid, idx) => (
                      <Reveal key={vid.id} variant="fade-up" delay={(idx % 3) * 90}>
                        <div
                          onClick={() => setActiveVideoModal(vid)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveVideoModal(vid);
                            }
                          }}
                          className="group cursor-pointer h-full rounded-3xl border border-neutral-200 hover:border-[#184D36]/40 bg-white overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col focus:outline-none focus:ring-2 focus:ring-[#184D36]/40"
                        >
                          <div className="relative aspect-video overflow-hidden bg-[#171B18]">
                            <img
                              src={vid.thumbnail}
                              alt={vid.title}
                              loading="lazy"
                              className="w-full h-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent flex items-center justify-center">
                              <span className="w-14 h-14 rounded-full bg-white/95 text-[#C64F14] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                                <Play className="w-6 h-6 ml-0.5 fill-current" />
                              </span>
                            </div>
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-[#184D36]">
                              {vid.category}
                            </span>
                            {vid.duration && (
                              <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/75 text-white text-xs font-mono">
                                {vid.duration}
                              </span>
                            )}
                          </div>
                          <div className="p-6 flex-1 flex flex-col justify-between">
                            <div>
                              <EditorialHeading as="h3" className="text-lg font-semibold text-[#184D36] mb-2 group-hover:text-[#C64F14] transition-colors">
                                {vid.title}
                              </EditorialHeading>
                              <p className="text-sm text-[#171B18]/80 leading-relaxed mb-4">
                                {vid.description}
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#184D36] group-hover:text-[#C64F14] transition-colors">
                              Watch preview <Play className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 7. ZIG-ZAG 4: CLASS EXPECTATIONS */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#EEF4EF] border-y border-[#184D36]/15 mt-12">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    Know What to Ask Before Your First Class
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Feeling comfortable begins with knowing what to expect. When you contact Harmony Yoga Classes, ask us about:
                  </p>
                  <ul className="space-y-3.5 bg-white rounded-2xl border border-[#184D36]/15 p-6 shadow-sm">
                    {[
                      ['The format:', 'whether the session is individual or shared.'],
                      ['The level:', 'what the class assumes you already know.'],
                      ['The instructor:', 'who will guide you and their relevant experience.'],
                      ['The schedule:', 'session length, available times, and regularity.'],
                      ['The practical details:', 'fees, equipment, and rescheduling terms.']
                    ].map(([lead, desc]) => (
                      <li key={lead} className="flex items-start gap-3 text-sm sm:text-base text-[#171B18]/85">
                        <Check className="w-5 h-5 text-[#184D36] shrink-0 mt-0.5" />
                        <span><strong className="text-[#171B18]">{lead}</strong> {desc}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-neutral-700">
                    Share any concerns that could affect your participation before confirming a class.
                  </p>
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-6">
                  <EditorialPhoto
                    src={PHOTOS.expectations}
                    alt="Unrolling a yoga mat in a peaceful room before class"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
              </div>
            </section>

            {/* 8. ZIG-ZAG 5: APPROACH */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <Reveal variant="slide-left" className="lg:col-span-6">
                  <EditorialPhoto
                    src={PHOTOS.approach}
                    alt="Unhurried yoga practice in warm natural sunlight"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-6 space-y-5">
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    Start With an Honest Conversation
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    You may want a more regular movement routine. You may be returning after months away from exercise. You may simply want an hour in your week that feels less rushed.
                  </p>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Tell us what brings you here. We’ll discuss the available options, answer your questions, and help you decide whether a class is the right fit.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('/contact')}
                      className="px-6 py-3.5 rounded-xl bg-[#184D36] hover:bg-[#133d2b] text-white text-sm font-medium transition-colors"
                    >
                      Tell Us What You’re Looking For
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* 9. ZIG-ZAG 6: LOCAL AVAILABILITY */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F3] border-y border-neutral-200/80">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <Reveal variant="slide-left" className="lg:col-span-6 order-2 lg:order-1 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C64F14]">
                    GURGAON &amp; ONLINE
                  </p>
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    Looking for Home Yoga Classes Near You in Gurgaon?
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Share your sector, locality, or society name, along with your preferred days and time. We’ll confirm whether home sessions are available for your location.
                  </p>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Prefer to join online? Let us know your time zone and schedule when you enquire.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('/contact', { format: 'home' })}
                      className="px-6 py-3.5 rounded-xl border border-[#184D36] text-[#184D36] hover:bg-[#EEF4EF] text-sm font-medium transition-colors"
                    >
                      Check Class Availability
                    </button>
                  </div>
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-6 order-1 lg:order-2">
                  <EditorialPhoto
                    src={PHOTOS.localGurgaon}
                    alt="Home yoga mat set up in a calm apartment interior"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
              </div>
            </section>

            {/* 10. PHOTO-PAIRED FAQ ACCORDION */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <Reveal variant="slide-left" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C64F14] mb-2">
                      FAQ
                    </p>
                    <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                      Questions Before You Start?
                    </EditorialHeading>
                  </div>
                  <EditorialPhoto
                    src={PHOTOS.faqSide}
                    alt="Calm seated reflection before yoga practice"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-7">
                  <FaqAccordion items={HOME_FAQS} />
                </Reveal>
              </div>
            </section>

            {/* 11. FINAL ENQUIRY SECTION */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F3] border-t border-neutral-200/80">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <Reveal variant="slide-left" className="lg:col-span-5 space-y-6">
                  <EditorialHeading as="h2" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                    Your First Step Can Be a Simple Conversation
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Tell us what you are looking for. We’ll help you understand the class options, fees, and availability before you decide.
                  </p>
                  <EditorialPhoto
                    src={PHOTOS.enquirySplit}
                    alt="Serene yoga space ready for a new session"
                    aspect="aspect-[4/3]"
                  />
                </Reveal>
                <Reveal variant="slide-right" delay={100} className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
                  <EnquiryForm
                    publishedServices={publishedServices}
                    onSubmitEnquiry={handleEnquirySubmit}
                    sourcePage="Homepage"
                    onOpenPrivacy={() => navigateTo('/privacy-policy')}
                  />
                </Reveal>
              </div>
            </section>
          </>
        )}

        {/* ================= CLASSES DIRECTORY ================= */}
        {currentRoute === '/yoga-classes' && (
          <section className="py-16 sm:py-20 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto space-y-16">
              <div className="max-w-3xl mx-auto text-center">
                <EditorialHeading as="h1" className="text-3xl sm:text-5xl font-semibold text-[#184D36] mb-4">
                  Find Your Yoga Class
                </EditorialHeading>
                <p className="text-base sm:text-lg text-[#171B18]/80 leading-relaxed">
                  Explore the formats and areas of practice available through Harmony Yoga Classes. Start with where you want to practise, then tell us what you would like from the sessions.
                </p>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
                  Delivery Formats
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.values(FORMAT_PAGES).map((fp) => (
                    <div key={fp.id} className="group rounded-3xl border border-neutral-200 overflow-hidden bg-[#FAF8F3] flex flex-col">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={fp.image}
                          alt={fp.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <EditorialHeading as="h3" className="text-2xl font-semibold text-[#184D36] mb-2">
                            {fp.h1}
                          </EditorialHeading>
                          <p className="text-sm sm:text-base text-[#171B18]/80 leading-relaxed mb-5">{fp.intro}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateTo(`/${fp.id}`)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#C64F14]"
                        >
                          View format details <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
                  Published Programs
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {publishedServices.map((srv) => (
                    <div
                      key={srv.id}
                      onClick={() => navigateTo(`/${srv.slug}`)}
                      className="group cursor-pointer rounded-3xl border border-neutral-200 overflow-hidden bg-white hover:bg-[#FAF8F3] transition-colors flex flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={srv.image}
                          alt={srv.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <EditorialHeading as="h3" className="text-lg font-semibold text-[#184D36] mb-2">
                            {srv.name}
                          </EditorialHeading>
                          <p className="text-sm text-[#171B18]/80 leading-relaxed mb-5">{srv.shortDesc}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#184D36] group-hover:text-[#C64F14]">
                          Explore {srv.name} <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= FORMAT OR SERVICE DETAIL PAGE ================= */}
        {(activeFormatDetail || activeServiceDetail) && (
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            {(() => {
              const page = activeFormatDetail || activeServiceDetail;
              return (
                <div className="max-w-5xl mx-auto space-y-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <button
                        type="button"
                        onClick={() => navigateTo('/yoga-classes')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#184D36]"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to All Classes
                      </button>
                      <EditorialHeading as="h1" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                        {page.h1}
                      </EditorialHeading>
                      <p className="text-base sm:text-lg text-[#171B18]/85 leading-relaxed">
                        {page.intro}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            navigateTo('/contact', {
                              format: page.defaultFormat || 'home',
                              program: activeServiceDetail ? activeServiceDetail.name : 'Help me choose'
                            })
                          }
                          className="px-6 py-3.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium transition-colors"
                        >
                          {page.ctaLabel}
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-6">
                      <EditorialPhoto src={page.image} alt={page.imageAlt} aspect="aspect-[4/3]" />
                    </div>
                  </div>

                  <div className="max-w-3xl space-y-8 border-t border-neutral-200 pt-10">
                    {page.sections.map((sec) => (
                      <div key={sec.heading}>
                        <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36] mb-2.5">
                          {sec.heading}
                        </EditorialHeading>
                        <p className="text-base text-[#171B18]/85 leading-relaxed">{sec.body}</p>
                      </div>
                    ))}
                  </div>

                  {page.faqs && page.faqs.length > 0 && (
                    <div className="max-w-3xl pt-4">
                      <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36] mb-4">
                        Common Questions
                      </EditorialHeading>
                      <FaqAccordion items={page.faqs} />
                    </div>
                  )}
                </div>
              );
            })()}
          </section>
        )}

        {/* ================= ABOUT PAGE ================= */}
        {currentRoute === '/about' && (
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <EditorialHeading as="h1" className="text-3xl sm:text-5xl font-semibold text-[#184D36]">
                    About Harmony Yoga Classes
                  </EditorialHeading>
                  <p className="text-base sm:text-lg text-[#171B18]/85 leading-relaxed">
                    Harmony Yoga Classes is a yoga service offering classes at home in Gurgaon and live online. Our starting point is simple: make it easier to explore a regular practice in a setting that works for you.
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <EditorialPhoto src={PHOTOS.aboutHeader} alt="Calm yoga practice" aspect="aspect-[4/3]" />
                </div>
              </div>

              <div className="max-w-3xl space-y-8 border-t border-neutral-200 pt-10">
                <div>
                  <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36] mb-2.5">
                    There Is More Than One Reason to Begin
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Some people come to yoga because they want to move more regularly. Others are looking for a quieter moment in a crowded week. Your reason does not have to sound impressive. It only has to matter to you.
                  </p>
                </div>

                <div>
                  <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36] mb-2.5">
                    A Clearer Way to Choose Your Class
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Before you commit, you should understand the format, schedule, fees, and who will guide you. We invite you to ask questions and share what you need from the experience.
                  </p>
                </div>

                <div>
                  <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36] mb-2.5">
                    At Home and Online
                  </EditorialHeading>
                  <p className="text-base text-[#171B18]/85 leading-relaxed">
                    Our home sessions serve Gurgaon, subject to location and schedule availability. Our online classes offer another way to join when attending from your own space suits you better.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('/contact')}
                    className="px-7 py-3.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium transition-colors"
                  >
                    Talk to Us About Classes
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= PLANS PAGE ================= */}
        {currentRoute === '/plans' && (
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <EditorialHeading as="h1" className="text-3xl sm:text-5xl font-semibold text-[#184D36]">
                    Yoga Class Plans and Fees
                  </EditorialHeading>
                  <p className="text-base sm:text-lg text-[#171B18]/85 leading-relaxed">
                    The right plan starts with a format and schedule you can attend. Tell us whether you prefer home or online classes and how often you would like to practise.
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <EditorialPhoto src={PHOTOS.plansHeader} alt="Peaceful yoga session" aspect="aspect-[4/3]" />
                </div>
              </div>

              <div className="bg-[#FAF8F3] rounded-3xl border border-neutral-200 p-7 sm:p-10 space-y-5 max-w-3xl">
                <EditorialHeading as="h2" className="text-2xl font-semibold text-[#184D36]">
                  Current Fees &amp; Options
                </EditorialHeading>
                <p className="text-base text-[#171B18]/85 leading-relaxed">
                  Contact us for current fees, session options, and availability.
                </p>
                <p className="text-sm text-neutral-700 leading-relaxed border-t border-neutral-200 pt-4">
                  <strong>Before booking, confirm:</strong> the session duration, number of classes, validity, rescheduling policy, and any applicable charges.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('/contact')}
                    className="px-7 py-3.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium transition-colors"
                  >
                    Request Plan Details
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= JOURNAL (BLOG) PAGE ================= */}
        {currentRoute === '/blog' && (
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto space-y-10">
              {activePostSlug ? (
                (() => {
                  const post = publishedPosts.find((p) => p.slug === activePostSlug);
                  if (!post) return null;
                  return (
                    <article className="space-y-6 max-w-3xl mx-auto">
                      <button
                        type="button"
                        onClick={() => setActivePostSlug(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#184D36]"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
                      </button>
                      <EditorialHeading as="h1" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                        {post.title}
                      </EditorialHeading>
                      <p className="text-xs text-neutral-500">Updated {post.updatedAt}</p>
                      <div className="space-y-4 text-base text-[#171B18]/85 leading-relaxed whitespace-pre-line border-t border-neutral-200 pt-6">
                        {post.body}
                      </div>
                    </article>
                  );
                })()
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-6 space-y-3">
                      <EditorialHeading as="h1" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                        The Harmony Yoga Classes Journal
                      </EditorialHeading>
                      <p className="text-base text-[#171B18]/80 leading-relaxed">
                        Practical questions, thoughtful guidance, and a clearer starting point for your yoga practice.
                      </p>
                    </div>
                    <div className="md:col-span-6">
                      <EditorialPhoto src={PHOTOS.journalHeader} alt="Harmony Yoga Classes Journal" aspect="aspect-[16/10]" />
                    </div>
                  </div>

                  {publishedPosts.length === 0 ? (
                    <div className="bg-[#FAF8F3] rounded-3xl border border-neutral-200 p-10 text-center space-y-3">
                      <BookOpen className="w-8 h-8 text-[#184D36]/40 mx-auto" />
                      <p className="text-base font-medium text-[#171B18]">
                        Articles are currently in preparation.
                      </p>
                      <p className="text-sm text-neutral-600 max-w-md mx-auto">
                        Open the <strong>Admin CMS → Journal</strong> tab to publish any of the 4 seeded editorial drafts and see them appear here live.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {publishedPosts.map((post) => (
                        <div
                          key={post.id}
                          onClick={() => setActivePostSlug(post.slug)}
                          className="cursor-pointer rounded-3xl border border-neutral-200 hover:border-[#184D36]/40 p-6 bg-white hover:bg-[#FAF8F3] transition-colors flex flex-col justify-between"
                        >
                          <div>
                            <EditorialHeading as="h2" className="text-xl font-semibold text-[#184D36] mb-2">
                              {post.title}
                            </EditorialHeading>
                            <p className="text-sm text-[#171B18]/80 mb-4">{post.excerpt}</p>
                          </div>
                          <span className="text-xs font-semibold text-[#C64F14]">Read article →</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        )}

        {/* ================= CONTACT PAGE ================= */}
        {currentRoute === '/contact' && (
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <EditorialHeading as="h1" className="text-3xl sm:text-4xl font-semibold text-[#184D36]">
                  Let’s Find a Place for Yoga in Your Week
                </EditorialHeading>
                <p className="text-base text-[#171B18]/85 leading-relaxed">
                  Tell us what you are looking for, where you would like to practise, and when you are usually available. We’ll get in touch to discuss class options.
                </p>
                <p className="text-sm text-neutral-600">
                  For home classes, share your Gurgaon locality. For online sessions, include your time zone.
                </p>
                <EditorialPhoto src={PHOTOS.contactHeader} alt="Bright home yoga space" aspect="aspect-[4/3]" />
              </div>

              <div className="lg:col-span-7 bg-[#FAF8F3] rounded-3xl border border-neutral-200 p-6 sm:p-8">
                <EnquiryForm
                  publishedServices={publishedServices}
                  onSubmitEnquiry={handleEnquirySubmit}
                  defaultFormat={enquiryContext.format}
                  defaultProgram={enquiryContext.program}
                  offerAttribution={enquiryContext.offer}
                  sourcePage="Contact Page"
                  onOpenPrivacy={() => navigateTo('/privacy-policy')}
                />
              </div>
            </div>
          </section>
        )}

        {/* ================= PRIVACY / TERMS DRAFT PAGE ================= */}
        {(currentRoute === '/privacy-policy' || currentRoute === '/terms') && (
          <section className="py-16 sm:py-20 px-4 sm:px-6">
            <div className="max-w-3xl mx-auto space-y-6">
              <span className="inline-block text-xs font-medium px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                Editable Draft — Owner Legal Review Required
              </span>
              <EditorialHeading as="h1" className="text-3xl font-semibold text-[#184D36]">
                {currentRoute === '/privacy-policy' ? 'Privacy Policy (Draft)' : 'Terms of Service (Draft)'}
              </EditorialHeading>
              <p className="text-base text-[#171B18]/85 leading-relaxed">
                {currentRoute === '/privacy-policy'
                  ? 'Harmony Yoga Classes collects only the contact details, format preferences, and locality or time zone information you submit in your class enquiry so our team can respond regarding availability, fees, and scheduling. We do not sell your personal information.'
                  : 'Submitting an enquiry on Harmony Yoga Classes does not automatically confirm a class booking. Session schedules, instructor assignment, fees, validity, and rescheduling terms are confirmed directly with you prior to starting.'}
              </p>
            </div>
          </section>
        )}
      </main>

      {/* Floating Quick-Enquiry Button */}
      {currentRoute !== '/contact' && (
        <button
          type="button"
          onClick={() => navigateTo('/contact')}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C64F14] hover:bg-[#A8400E] text-white text-sm font-medium shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Enquire About Classes</span>
        </button>
      )}

      {/* Video Lightbox Modal (Plays only when user clicks a video) */}
      {activeVideoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideoModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideoModal.title}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-neutral-200">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C64F14]">
                  {activeVideoModal.category}
                </span>
                <EditorialHeading as="h3" className="text-lg font-semibold text-[#184D36] truncate">
                  {activeVideoModal.title}
                </EditorialHeading>
              </div>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideoModal(null)}
                className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-600 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-[#171B18] w-full">
              {(() => {
                const embed = getVideoEmbedInfo(activeVideoModal.videoUrl);
                if (embed.type === 'iframe') {
                  return (
                    <iframe
                      src={embed.src}
                      title={activeVideoModal.title}
                      className="w-full h-full"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                if (embed.type === 'video') {
                  return (
                    <video
                      src={embed.src}
                      controls
                      className="w-full h-full object-contain"
                    />
                  );
                }
                return (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/80 p-6 text-center space-y-3">
                    <Film className="w-10 h-10 text-white/50" />
                    <p className="text-sm">This video link cannot be embedded directly.</p>
                    <a
                      href={embed.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#C64F14] text-white text-xs font-medium"
                    >
                      Open Video in New Tab
                    </a>
                  </div>
                );
              })()}
            </div>

            <div className="px-5 py-4 bg-[#FAF8F3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#171B18]/80">{activeVideoModal.description}</p>
              <button
                type="button"
                onClick={() =>
                  navigateTo('/contact', {
                    program: activeVideoModal.category
                  })
                }
                className="shrink-0 px-5 py-2.5 rounded-xl bg-[#C64F14] hover:bg-[#A8400E] text-white text-xs font-medium transition-colors"
              >
                Enquire About This Class
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#171B18] text-white/90 py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-sm">
            <span className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="w-6 h-6 text-[#C64F14]" />
              <span style={{ fontFamily: 'Georgia, serif' }} className="text-xl font-semibold text-white">
                {brandSettings.brandName}
              </span>
            </span>
            <p className="text-sm text-white/70 mt-2 leading-relaxed">
              {brandSettings.tagline}
            </p>
            {(brandSettings.phone || brandSettings.email) && (
              <p className="text-xs text-white/60 mt-3">
                {brandSettings.phone} {brandSettings.phone && brandSettings.email && '·'} {brandSettings.email}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {publicNav.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateTo(item.route)}
                className="text-white/75 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigateTo('/privacy-policy')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/terms')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {brandSettings.brandName}. All rights reserved.</span>
          <span>At-home yoga in Gurgaon &amp; live online sessions.</span>
        </div>
      </footer>
    </div>
  );
}