import { HospitalEstimatedCosts } from '../types';
import { Language } from '../context/LanguageContext';

interface HospitalExtraEntry {
  costsBn: HospitalEstimatedCosts;
  costsEn: HospitalEstimatedCosts;
  pickupBn: string;
  pickupEn: string;
}

const HOSPITAL_EXTRAS_MAP: Record<string, HospitalExtraEntry> = {
  'medanta-gurugram': {
    costsBn: {
      consultation: '৳১,৭০০ – ৳২,৯০০ (প্রাথমিক কনসাল্টেশন)',
      diagnosticPackage: '৳১৭,৫০০ – ৳৫০,০০০ (কার্ডিয়াক/কমপ্রিহেনসিভ চেকআপ)',
      majorProcedureRange: '৳২,৬০,০০০ – ৳৯,৪০,০০০+ (সার্জারি ও ওয়ার্ড অনুযায়ী)'
    },
    costsEn: {
      consultation: '৳1,700 – ৳2,900 (Specialist OPD)',
      diagnosticPackage: '৳17,500 – ৳50,000 (Cardiac / Comprehensive Checkup)',
      majorProcedureRange: '৳2,60,000 – ৳9,40,000+ (Surgery & Ward dependent)'
    },
    pickupBn: 'দিল্লি ইন্দিরা গান্ধী আন্তর্জাতিক বিমানবন্দর (DEL) থেকে ৩০–৪০ মিনিটের দূরত্বে; মেডিকেল ইনভাইটেশন অনুযায়ী হসপিটাল ক্যাব ও বাংলাভাষী ইন্টারন্যাশনাল ডেস্ক সমন্বয়।',
    pickupEn: '30–40 min from Delhi IGI Airport (DEL); hospital cab pickup & Bengali-speaking international desk coordinated via your medical invitation.'
  },
  'desun-kolkata': {
    costsBn: {
      consultation: '৳১,০০০ – ৳১,৭৫০ (প্রাথমিক কনসাল্টেশন)',
      diagnosticPackage: '৳৯,৫০০ – ৳২৬,০০০ (হেলথ/হার্ট চেকআপ)',
      majorProcedureRange: '৳১,৭৫,০০০ – ৳৫,৫০,০০০+ (প্রসিডিউর অনুযায়ী)'
    },
    costsEn: {
      consultation: '৳1,000 – ৳1,750 (Specialist OPD)',
      diagnosticPackage: '৳9,500 – ৳26,000 (Health / Cardiac Panel)',
      majorProcedureRange: '৳1,75,000 – ৳5,50,000+ (Procedure dependent)'
    },
    pickupBn: 'কলকাতা নেতাজি সুভাষ বিমানবন্দর (CCU) থেকে ~৪৫ মিনিট ও শিয়ালদহ/কলকাতা স্টেশন থেকে ২৫–৩৫ মিনিট; অ্যাম্বুলেন্স/ক্যাব ও বাংলাভাষী সহায়তা।',
    pickupEn: '~45 min from Kolkata Airport (CCU) and 25–35 min from Sealdah/Kolkata station; cab/ambulance & Bengali coordinator available.'
  },
  'peerless-kolkata': {
    costsBn: {
      consultation: '৳১,০০০ – ৳১,৭৫০ (প্রাথমিক কনসাল্টেশন)',
      diagnosticPackage: '৳৮,০০০ – ৳২৩,০০০ (ডায়াগনস্টিক প্যাকেজ)',
      majorProcedureRange: '৳১,৩৫,০০০ – ৳৪,৬০,০০০+ (চিকিৎসার ধরন অনুযায়ী)'
    },
    costsEn: {
      consultation: '৳1,000 – ৳1,750 (Specialist OPD)',
      diagnosticPackage: '৳8,000 – ৳23,000 (Diagnostic Panel)',
      majorProcedureRange: '৳1,35,000 – ৳4,60,000+ (Treatment dependent)'
    },
    pickupBn: 'কলকাতা বিমানবন্দর (CCU) থেকে ৪৫–৫৫ মিনিট ও কবি সুভাষ মেট্রো থেকে ৫ মিনিট; বাংলাদেশি রোগী সেল থেকে প্রাইভেট কার সমন্বয়।',
    pickupEn: '45–55 min from Kolkata Airport (CCU) and 5 min from Kavi Subhash Metro; car pickup arranged through Bangladesh Patient Desk.'
  },
  'apollo-hospitals': {
    costsBn: {
      consultation: '৳১,৪৫০ – ৳২,৬০০ (চেন্নাই/দিল্লি/কলকাতা ভেদে)',
      diagnosticPackage: '৳১৪,৫০০ – ৳৪৩,৫০০ (এক্সিকিউটিভ হেলথ চেকআপ)',
      majorProcedureRange: '৳২,৭৫,০০০ – ৳১০,৮৫,০০০+ (রোবোটিক/ট্রান্সপ্লান্ট/অনকোলজি)'
    },
    costsEn: {
      consultation: '৳1,450 – ৳2,600 (Chennai / Delhi / Kolkata)',
      diagnosticPackage: '৳14,500 – ৳43,500 (Executive Health Panel)',
      majorProcedureRange: '৳2,75,000 – ৳10,85,000+ (Robotic / Oncology / Transplant)'
    },
    pickupBn: 'চেন্নাই (MAA), দিল্লি (DEL) ও কলকাতা (CCU) বিমানবন্দর থেকে ডেডিকেটেড ইন্টারন্যাশনাল পেশেন্ট পিকআপ ও গেস্ট হাউস ড্রপ সুবিধা।',
    pickupEn: 'Dedicated International Patient Lounge pickup from Chennai (MAA), Delhi (DEL), and Kolkata (CCU) airports to hospital or guest house.'
  },
  'rtiics-kolkata': {
    costsBn: {
      consultation: '৳১,১৫০ – ৳২,০০০ (কার্ডিয়াক কনসাল্টেশন)',
      diagnosticPackage: '৳১১,০০০ – ৳২৯,০০০ (ইকো/এনজিওগ্রাম/কার্ডিয়াক স্ক্রিনিং)',
      majorProcedureRange: '৳২,০০,০০০ – ৳৬,১০,০০০+ (বাইপাস/ভালভ/পেডিয়াট্রিক হার্ট)'
    },
    costsEn: {
      consultation: '৳1,150 – ৳2,000 (Cardiac OPD)',
      diagnosticPackage: '৳11,000 – ৳29,000 (Echo / Angiogram / Cardiac Workup)',
      majorProcedureRange: '৳2,00,000 – ৳6,10,000+ (Bypass / Valve / Pediatric Cardiac)'
    },
    pickupBn: 'কলকাতা বিমানবন্দর (CCU) থেকে ~৪৫ মিনিট ও হাওড়া/মৈত্রী চিৎপুর স্টেশন থেকে ৪০ মিনিট; মুকুন্দপুর বাইপাসে হোটেল/গেস্টহাউস ও গাড়ি সমন্বয়।',
    pickupEn: '~45 min from Kolkata Airport (CCU) and 40 min from Howrah/Chitpur; Mukundapur bypass hotel & private transfer coordinated.'
  },
  'aiims-delhi': {
    costsBn: {
      consultation: 'সরকারি ফি (ন্যূনতম, বিদেশি রোগী প্রোটোকল অনুযায়ী)',
      diagnosticPackage: '৳৫,০০০ – ৳২২,০০০ (অ্যাপয়েন্টমেন্ট ও ল্যাব ভেদে)',
      majorProcedureRange: '৳৭২,০০০ – ৳৩,৬০,০০০+ (অত্যন্ত সাশ্রয়ী সরকারি রেফারেল রেট)'
    },
    costsEn: {
      consultation: 'Government-subsidized OPD schedule (Foreign Patient protocol)',
      diagnosticPackage: '৳5,000 – ৳22,000 (Lab & imaging dependent)',
      majorProcedureRange: '৳72,000 – ৳3,60,000+ (Subsidized apex referral rates)'
    },
    pickupBn: 'দিল্লি বিমানবন্দর (DEL) থেকে ২৫–৩৫ মিনিট ও AIIMS মেট্রো স্টেশনের পাশে; গ্রিন পার্ক/সাউথ এক্সটেনশন গেস্টহাউস ও অনুবাদক গাইড সহায়তা।',
    pickupEn: '25–35 min from Delhi Airport (DEL), right at AIIMS Metro; Green Park / South Ex stay & Bengali translator support arranged.'
  },
  'cmc-vellore': {
    costsBn: {
      consultation: '৳৭৫০ – ৳১,৪৫০ (প্রাইভেট ওপিডি; জেনারেল ওপিডি আরও সাশ্রয়ী)',
      diagnosticPackage: '৳৬,৫০০ – ৳২৩,০০০ (ল্যাব টেস্ট ও ইমেজিং ভেদে)',
      majorProcedureRange: '৳১,১০,০০০ – ৳৫,০৫,০০০+ (অলাভজনক মিশন হাসপাতালের সাশ্রয়ী রেট)'
    },
    costsEn: {
      consultation: '৳750 – ৳1,450 (Private OPD; General OPD even more subsidized)',
      diagnosticPackage: '৳6,500 – ৳23,000 (Lab tests & imaging dependent)',
      majorProcedureRange: '৳1,10,000 – ৳5,05,000+ (Subsidized mission-hospital tariff)'
    },
    pickupBn: 'কাটপাডি জংশন রেলস্টেশন থেকে ১৫–২০ মিনিট ও চেন্নাই আন্তর্জাতিক বিমানবন্দর (MAA) থেকে প্রায় ২.৫–৩ ঘণ্টা; এয়ারপোর্ট প্রাইভেট ক্যাব, ভেলোর গেস্টহাউস ও বাংলাভাষী সহায়তা সমন্বয়।',
    pickupEn: '15–20 min from Katpadi Junction Railway Station and ~2.5–3 hrs from Chennai Airport (MAA); private airport cab, Vellore guest house & Bengali assistance coordinated.'
  }
};

export function getHospitalExtras(
  hospitalId: string,
  city: string,
  language: Language
): { estimatedCosts: HospitalEstimatedCosts; airportPickup: string } {
  const specific = HOSPITAL_EXTRAS_MAP[hospitalId];
  if (specific) {
    return {
      estimatedCosts: language === 'bn' ? specific.costsBn : specific.costsEn,
      airportPickup: language === 'bn' ? specific.pickupBn : specific.pickupEn
    };
  }

  const cityLower = city.toLowerCase();
  const isKolkata = cityLower.includes('kolkata') || city.includes('কলকাতা') || cityLower.includes('howrah') || city.includes('হাওড়া');
  const isChennai = cityLower.includes('chennai') || city.includes('চেন্নাই');
  const isHyderabad = cityLower.includes('hyderabad') || city.includes('হায়দ্রাবাদ');

  if (language === 'bn') {
    if (isKolkata) {
      return {
        estimatedCosts: {
          consultation: '৳১,১০০ – ৳১,৯০০ (স্পেশালিস্ট ওপিডি)',
          diagnosticPackage: '৳৯,৫০০ – ৳২৭,০০০ (প্রয়োজনীয় টেস্ট ও ইমেজিং)',
          majorProcedureRange: '৳১,৬০,০০০ – ৳৫,৮০,০০০+ (চিকিৎসার ধরন ও ওয়ার্ড অনুযায়ী)'
        },
        airportPickup: 'কলকাতা বিমানবন্দর (CCU), চিৎপুর মৈত্রী স্টেশন বা হাওড়া/শিয়ালদহ থেকে ৩০–৫০ মিনিট; প্রাইভেট ক্যাব ও বাংলাভাষী রোগী সহায়তা ডেস্ক সমন্বয়।'
      };
    }
    if (isChennai) {
      return {
        estimatedCosts: {
          consultation: '৳১,৩০০ – ৳২,৩০০ (স্পেশালিস্ট ওপিডি)',
          diagnosticPackage: '৳১৩,০০০ – ৳৩৬,০০০ (রোগ অনুযায়ী ডায়াগনস্টিক প্যানেল)',
          majorProcedureRange: '৳২,৩০,০০০ – ৳৮,৪০,০০০+ (সার্জারি ও রুম ক্যাটাগরি অনুযায়ী)'
        },
        airportPickup: 'চেন্নাই আন্তর্জাতিক বিমানবন্দর (MAA) থেকে ২৫–৪৫ মিনিট ও চেন্নাই সেন্ট্রাল রেলস্টেশন থেকে ২০–৩৫ মিনিট; হাসপাতাল ফ্রি/পে-ক্যাব পিকআপ ও বাংলা অনুবাদক সহায়তা।'
      };
    }
    if (isHyderabad) {
      return {
        estimatedCosts: {
          consultation: '৳১,১৫০ – ৳২,২০০ (স্পেশালিস্ট ওপিডি)',
          diagnosticPackage: '৳১১,৫০০ – ৳৩২,০০০ (অনকোলজি/স্পেশালিটি চেকআপ)',
          majorProcedureRange: '৳২,০০,০০০ – ৳৭,৫০,০০০+ (প্যাকেজ ও সার্জারি অনুযায়ী)'
        },
        airportPickup: 'হায়দ্রাবাদ শামশাবাদ বিমানবন্দর (HYD) থেকে ৪৫ মিনিট; হসপিটাল ইন্টারন্যাশনাল ডেস্ক কর্তৃক এয়ারপোর্ট পিকআপ ও কাছাকাছি হোটেল সমন্বয়।'
      };
    }
    return {
      estimatedCosts: {
        consultation: '৳১,৪৫০ – ৳২,৬০০ (স্পেশালিস্ট ওপিডি)',
        diagnosticPackage: '৳১৪,৫০০ – ৳৪০,৫০০ (ডায়াগনস্টিক ও ইমেজিং)',
        majorProcedureRange: '৳২,৪৫,০০০ – ৳৮,৭০,০০০+ (সার্জারি ও কেবিন ক্যাটাগরি অনুযায়ী)'
      },
      airportPickup: 'নতুন দিল্লি (DEL) বা ব্যাঙ্গালোর (BLR) বিমানবন্দর থেকে ৩০–৪৫ মিনিট; হসপিটাল ক্যাব পিকআপ, সিম কার্ড ও দোভাষী সমন্বয়।'
    };
  }

  if (isKolkata) {
    return {
      estimatedCosts: {
        consultation: '৳1,100 – ৳1,900 (Specialist OPD)',
        diagnosticPackage: '৳9,500 – ৳27,000 (Labs & Imaging)',
        majorProcedureRange: '৳1,60,000 – ৳5,80,000+ (Treatment & Ward dependent)'
      },
      airportPickup: '30–50 min from Kolkata Airport (CCU), Chitpur Maitree station, or Howrah/Sealdah; private cab & Bengali coordination desk available.'
    };
  }
  if (isChennai) {
    return {
      estimatedCosts: {
        consultation: '৳1,300 – ৳2,300 (Specialist OPD)',
        diagnosticPackage: '৳13,000 – ৳36,000 (Specialty Diagnostic Panel)',
        majorProcedureRange: '৳2,30,000 – ৳8,40,000+ (Procedure & Room dependent)'
      },
      airportPickup: '25–45 min from Chennai Airport (MAA) and 20–35 min from Chennai Central; hospital transfer & Bengali translator support coordinated.'
    };
  }
  if (isHyderabad) {
    return {
      estimatedCosts: {
        consultation: '৳1,150 – ৳2,200 (Specialist OPD)',
        diagnosticPackage: '৳11,500 – ৳32,000 (Oncology / Specialty Panel)',
        majorProcedureRange: '৳2,00,000 – ৳7,50,000+ (Package & Surgery dependent)'
      },
      airportPickup: '45 min from Hyderabad Airport (HYD); hospital international desk coordinates airport pickup and nearby patient-friendly stays.'
    };
  }
  return {
    estimatedCosts: {
      consultation: '৳1,450 – ৳2,600 (Specialist OPD)',
      diagnosticPackage: '৳14,500 – ৳40,500 (Diagnostics & Imaging)',
      majorProcedureRange: '৳2,45,000 – ৳8,70,000+ (Surgery & Room category dependent)'
    },
    airportPickup: '30–45 min from New Delhi (DEL) or Bengaluru (BLR) airports; hospital cab pickup, SIM guidance & translator coordination arranged.'
  };
}
