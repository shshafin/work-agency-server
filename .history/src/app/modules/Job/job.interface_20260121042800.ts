export type TJob = {
  jobId: string; // ইউনিক রেফারেন্স নম্বর (e.g., WS-2024-001)
  title: string;
  sector:
    | 'Agriculture'
    | 'Construction'
    | 'Logistics'
    | 'HoReCa'
    | 'Production'
    | 'Others';
  location: string;
  jobType: 'Full-time' | 'Temporary' | 'Contract';
  salary: string;
  description: string;
  requirements: string[];
  benefits: {
    accommodation: boolean;
    transport: boolean;
    insurance: boolean;
    meals: boolean;
  };
  isFeatured: boolean;
  status: 'active' | 'closed'; // জব কি এখনো খালি আছে নাকি ফিলাপ হয়ে গেছে
  isDeleted: boolean;
};
