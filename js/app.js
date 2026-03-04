"use strict";
/* ============================================================
   SkillBridge AI — app.js
   - Real company logos via Clearbit
   - Live jobs from local server (Remotive API)
   - Fallback to real job search links (LinkedIn, Naukri, Indeed)
   - Full skill extraction, gap analysis, chat
   ============================================================ */

const API_BASE = "http://localhost:5000";

/* ── SVG Icons ── */
const IC = {
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  arrow:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  ext:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  pin:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  money:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  clock:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  code:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  chart:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  mobile:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>`,
  brain:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.14z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.14z"/></svg>`,
  target:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  gear:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  book:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  yt:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>`,
  course:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  bolt:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  users:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  robot:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
};

/* ── APP STATE ── */
const S = {
  user: null,
  skills: [],
  uploaded: false,
  selectedRole: null,
  serverOnline: false,
};

/* ── DATA ── */
const SKILLS_DB = [
  /* Tech - Frontend */
  "JavaScript","TypeScript","React","Angular","Vue.js","HTML","CSS","Tailwind CSS","Bootstrap","Next.js","Svelte",
  /* Tech - Backend */
  "Python","Java","Node.js","Express.js","Django","Flask","Spring Boot","PHP","Ruby on Rails","FastAPI","C++","C#",".NET","Go","Rust",
  /* Tech - Mobile */
  "Android Development","Kotlin","Swift","iOS","Flutter","React Native",
  /* Tech - Data & AI */
  "Machine Learning","Deep Learning","TensorFlow","PyTorch","Scikit-learn","Pandas","NumPy","Data Analysis","NLP","Computer Vision","Generative AI","LLMs","OpenAI API",
  /* Tech - Data tools */
  "SQL","MySQL","PostgreSQL","MongoDB","Firebase","Redis","Elasticsearch","Tableau","Power BI","Excel","Google Sheets","Looker","Snowflake","dbt",
  /* Tech - Cloud & DevOps */
  "AWS","Azure","GCP","Docker","Kubernetes","CI/CD","Linux","Bash","Git","GitHub","DevOps","Microservices","Terraform","Jenkins","Nginx",
  /* Tech - Other */
  "REST API","GraphQL","Figma","UI/UX","Cybersecurity","Networking","Blockchain","Web3","Solidity",
  /* Non-Tech - Marketing */
  "Digital Marketing","SEO","SEM","Google Ads","Meta Ads","Content Marketing","Email Marketing","Affiliate Marketing","Social Media Marketing","Influencer Marketing","Brand Management","Copywriting","Performance Marketing",
  /* Non-Tech - Sales & Business */
  "Lead Generation","Sales","B2B Sales","B2C Sales","CRM","Salesforce","HubSpot","Business Development","Cold Calling","Client Relationship Management","Negotiation","Key Account Management",
  /* Non-Tech - Analytics & Finance */
  "Business Analysis","Financial Analysis","Financial Modelling","Accounting","Tally","GST","Valuation","Investment Analysis","Risk Management","Business Intelligence","Market Research","Competitor Analysis",
  /* Non-Tech - HR & Ops */
  "Human Resources","Talent Acquisition","Recruitment","Payroll","Performance Management","Operations Management","Supply Chain","Logistics","Project Management","Process Improvement","Six Sigma",
  /* Non-Tech - Design & Content */
  "Graphic Design","Video Editing","Canva","Adobe Photoshop","Adobe Illustrator","Premiere Pro","After Effects","Content Writing","Technical Writing","Blog Writing",
  /* Non-Tech - Soft Skills */
  "Communication","Leadership","Problem Solving","Teamwork","Time Management","Critical Thinking","Presentation Skills","Public Speaking","Agile","Scrum","Product Management"
];

const ROLES = [
  {
    id:"swe", title:"Software Engineer", iconClass:"ri-swe", icon:IC.code,
    desc:"Build scalable software systems and applications.",
    required:["JavaScript","Python","Java","Git","REST API","SQL","Docker","HTML","CSS"],
    nice:["TypeScript","React","Node.js","AWS","Kubernetes"],
    salary:"₹8–28 LPA", salaryGlobal:"$80k–160k", demand:"High", searchQ:"software engineer",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Software+Engineer&location=India",
    naukri:"https://www.naukri.com/software-engineer-jobs",
    indeed:"https://in.indeed.com/jobs?q=Software+Engineer",
    internshala:"https://internshala.com/internships/software-development-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=software+engineer"
  },
  {
    id:"data", title:"Data Analyst", iconClass:"ri-data", icon:IC.chart,
    desc:"Derive actionable insights from data to drive business decisions.",
    required:["Python","SQL","Excel","Data Analysis","Pandas","NumPy","Tableau"],
    nice:["Machine Learning","Scikit-learn","Power BI","MongoDB"],
    salary:"₹6–22 LPA", salaryGlobal:"$60k–120k", demand:"High", searchQ:"data analyst",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Data+Analyst&location=India",
    naukri:"https://www.naukri.com/data-analyst-jobs",
    indeed:"https://in.indeed.com/jobs?q=Data+Analyst",
    internshala:"https://internshala.com/internships/data-science-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=data+analyst"
  },
  {
    id:"ds", title:"Data Scientist", iconClass:"ri-ml", icon:IC.brain,
    desc:"Build predictive models and extract deep insights from complex datasets.",
    required:["Python","Machine Learning","Pandas","NumPy","Scikit-learn","SQL","Statistics"],
    nice:["Deep Learning","TensorFlow","PyTorch","Tableau","Spark"],
    salary:"₹10–35 LPA", salaryGlobal:"$90k–175k", demand:"High", searchQ:"data scientist",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Data+Scientist&location=India",
    naukri:"https://www.naukri.com/data-scientist-jobs",
    indeed:"https://in.indeed.com/jobs?q=Data+Scientist",
    internshala:"https://internshala.com/internships/data-science-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=data+scientist"
  },
  {
    id:"android", title:"Android Developer", iconClass:"ri-android", icon:IC.mobile,
    desc:"Design and build high-quality native Android applications.",
    required:["Android Development","Kotlin","Java","Git","Firebase","REST API"],
    nice:["Flutter","React Native","SQL","CI/CD"],
    salary:"₹5–20 LPA", salaryGlobal:"$70k–140k", demand:"Moderate", searchQ:"android developer",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Android+Developer&location=India",
    naukri:"https://www.naukri.com/android-developer-jobs",
    indeed:"https://in.indeed.com/jobs?q=Android+Developer",
    internshala:"https://internshala.com/internships/android-app-development-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=android+developer"
  },
  {
    id:"ml", title:"ML Engineer", iconClass:"ri-ml", icon:IC.brain,
    desc:"Build, train, and deploy production machine learning models.",
    required:["Python","Machine Learning","TensorFlow","PyTorch","NumPy","Pandas","Scikit-learn"],
    nice:["Docker","AWS","Kubernetes","SQL"],
    salary:"₹10–35 LPA", salaryGlobal:"$100k–200k", demand:"High", searchQ:"machine learning engineer",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Machine+Learning+Engineer&location=India",
    naukri:"https://www.naukri.com/machine-learning-engineer-jobs",
    indeed:"https://in.indeed.com/jobs?q=Machine+Learning+Engineer",
    internshala:"https://internshala.com/internships/machine-learning-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=machine+learning+engineer"
  },
  {
    id:"pm", title:"Product Manager", iconClass:"ri-pm", icon:IC.target,
    desc:"Define product vision and lead cross-functional teams to execution.",
    required:["Product Management","Agile","Scrum","Communication","Figma","Excel"],
    nice:["SQL","Data Analysis","UI/UX","REST API"],
    salary:"₹12–40 LPA", salaryGlobal:"$90k–180k", demand:"Moderate", searchQ:"product manager",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Product+Manager&location=India",
    naukri:"https://www.naukri.com/product-manager-jobs",
    indeed:"https://in.indeed.com/jobs?q=Product+Manager",
    internshala:"https://internshala.com/internships/product-management-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=product+manager"
  },
  {
    id:"devops", title:"DevOps Engineer", iconClass:"ri-devops", icon:IC.gear,
    desc:"Automate infrastructure and build reliable CI/CD pipelines.",
    required:["Docker","Kubernetes","CI/CD","AWS","Linux","Bash","Git"],
    nice:["Python","Terraform","Azure","GCP"],
    salary:"₹8–32 LPA", salaryGlobal:"$85k–165k", demand:"High", searchQ:"devops engineer",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=DevOps+Engineer&location=India",
    naukri:"https://www.naukri.com/devops-engineer-jobs",
    indeed:"https://in.indeed.com/jobs?q=DevOps+Engineer",
    internshala:"https://internshala.com/internships/devops-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=devops+engineer"
  },
  {
    id:"ba", title:"Business Analyst", iconClass:"ri-data", icon:IC.chart,
    desc:"Bridge business needs and technical solutions with data-driven insights.",
    required:["Business Analysis","Excel","Communication","SQL","Agile","Presentation Skills"],
    nice:["Power BI","Tableau","Project Management","Salesforce","Market Research"],
    salary:"₹6–22 LPA", salaryGlobal:"$65k–120k", demand:"High", searchQ:"business analyst",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Business+Analyst&location=India",
    naukri:"https://www.naukri.com/business-analyst-jobs",
    indeed:"https://in.indeed.com/jobs?q=Business+Analyst",
    internshala:"https://internshala.com/internships/business-analytics-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=business+analyst"
  },
  {
    id:"marketing", title:"Digital Marketer", iconClass:"ri-pm", icon:IC.target,
    desc:"Drive brand growth and leads through data-driven digital campaigns.",
    required:["Digital Marketing","SEO","Google Ads","Content Marketing","Social Media Marketing","Email Marketing"],
    nice:["Meta Ads","Affiliate Marketing","Copywriting","HubSpot","Analytics"],
    salary:"₹4–18 LPA", salaryGlobal:"$50k–110k", demand:"High", searchQ:"digital marketing",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Digital+Marketing&location=India",
    naukri:"https://www.naukri.com/digital-marketing-jobs",
    indeed:"https://in.indeed.com/jobs?q=Digital+Marketing",
    internshala:"https://internshala.com/internships/digital-marketing-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=digital+marketing"
  },
  {
    id:"leadgen", title:"Lead Generation Specialist", iconClass:"ri-pm", icon:IC.users,
    desc:"Identify and qualify high-quality prospects to fuel the sales pipeline.",
    required:["Lead Generation","CRM","Communication","Sales","Cold Calling"],
    nice:["HubSpot","Salesforce","Email Marketing","B2B Sales","Market Research"],
    salary:"₹3–14 LPA", salaryGlobal:"$45k–90k", demand:"High", searchQ:"lead generation specialist",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Lead+Generation&location=India",
    naukri:"https://www.naukri.com/lead-generation-jobs",
    indeed:"https://in.indeed.com/jobs?q=Lead+Generation",
    internshala:"https://internshala.com/internships/sales-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=lead+generation"
  },
  {
    id:"finance", title:"Financial Analyst", iconClass:"ri-data", icon:IC.money,
    desc:"Analyse financial data to guide investment and business strategy.",
    required:["Financial Analysis","Excel","Accounting","Financial Modelling","Tally"],
    nice:["Valuation","Investment Analysis","Power BI","Risk Management","GST"],
    salary:"₹5–20 LPA", salaryGlobal:"$60k–130k", demand:"Moderate", searchQ:"financial analyst",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=Financial+Analyst&location=India",
    naukri:"https://www.naukri.com/financial-analyst-jobs",
    indeed:"https://in.indeed.com/jobs?q=Financial+Analyst",
    internshala:"https://internshala.com/internships/finance-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=financial+analyst"
  },
  {
    id:"hr", title:"HR & Talent Acquisition", iconClass:"ri-pm", icon:IC.users,
    desc:"Attract, hire, and retain top talent while building a great workplace.",
    required:["Human Resources","Recruitment","Communication","Talent Acquisition","Leadership"],
    nice:["Payroll","Performance Management","Excel","Agile"],
    salary:"₹4–16 LPA", salaryGlobal:"$50k–100k", demand:"Moderate", searchQ:"human resources recruiter",
    linkedin:"https://www.linkedin.com/jobs/search/?keywords=HR+Recruiter&location=India",
    naukri:"https://www.naukri.com/hr-jobs",
    indeed:"https://in.indeed.com/jobs?q=HR+Recruiter",
    internshala:"https://internshala.com/internships/hr-internship/",
    unstop:"https://unstop.com/jobs?searchTerm=human+resources"
  }
];

/* Real companies with multiple logo fallbacks + official careers pages */
const COMPANIES = [
  { name:"Google",    domain:"google.com",    logo:"https://logo.clearbit.com/google.com",    logoFb:"https://www.google.com/favicon.ico",    color:"#4285F4", type:"Big Tech · MNC",       careers:"https://careers.google.com/", roles:["swe","ml","data","devops"], location:"Bengaluru, Hyderabad", openings:"200+", tags:["Top Employer","Remote"] },
  { name:"Microsoft", domain:"microsoft.com", logo:"https://logo.clearbit.com/microsoft.com", logoFb:"https://www.microsoft.com/favicon.ico", color:"#00A4EF", type:"Big Tech · MNC",       careers:"https://careers.microsoft.com/", roles:["swe","devops","pm","ml"], location:"Hyderabad, Bengaluru", openings:"150+", tags:["Top Employer","Hybrid"] },
  { name:"Amazon",    domain:"amazon.com",    logo:"https://logo.clearbit.com/amazon.com",    logoFb:"https://amazon.com/favicon.ico",        color:"#FF9900", type:"E-commerce · Cloud",   careers:"https://www.amazon.jobs/", roles:["swe","devops","data","ml"], location:"Bengaluru, Chennai", openings:"300+", tags:["AWS","High Growth"] },
  { name:"Flipkart",  domain:"flipkart.com",  logo:"https://logo.clearbit.com/flipkart.com",  logoFb:"https://flipkart.com/favicon.ico",      color:"#2874F0", type:"E-commerce · Unicorn", careers:"https://www.flipkartcareers.com/", roles:["swe","android","ml","data"], location:"Bengaluru", openings:"80+", tags:["Startup Culture"] },
  { name:"Infosys",   domain:"infosys.com",   logo:"https://logo.clearbit.com/infosys.com",   logoFb:"https://www.infosys.com/favicon.ico",   color:"#007CC3", type:"IT Services · MNC",    careers:"https://www.infosys.com/careers/", roles:["swe","data","devops","pm"], location:"Pan India", openings:"500+", tags:["Fresher Friendly"] },
  { name:"TCS",       domain:"tcs.com",       logo:"https://logo.clearbit.com/tcs.com",       logoFb:"https://www.tcs.com/favicon.ico",       color:"#E31837", type:"IT Services · MNC",    careers:"https://www.tcs.com/careers", roles:["swe","devops","data"], location:"Pan India", openings:"1000+", tags:["Largest IT Co."] },
  { name:"Razorpay",  domain:"razorpay.com",  logo:"https://logo.clearbit.com/razorpay.com",  logoFb:"https://razorpay.com/favicon.ico",      color:"#2D9CDB", type:"Fintech · Unicorn",    careers:"https://razorpay.com/jobs/", roles:["swe","android","devops","data"], location:"Bengaluru", openings:"40+", tags:["Fintech Leader"] },
  { name:"CRED",      domain:"cred.club",     logo:"https://logo.clearbit.com/cred.club",     logoFb:"https://cred.club/favicon.ico",         color:"#1C1C1C", type:"Fintech · Unicorn",    careers:"https://careers.cred.club/", roles:["swe","android","data","pm"], location:"Bengaluru", openings:"25+", tags:["Design-First"] },
  { name:"Zepto",     domain:"zepto.com",     logo:"https://logo.clearbit.com/zepto.com",     logoFb:"https://zepto.com/favicon.ico",         color:"#9B51E0", type:"Quick Commerce",       careers:"https://www.zepto.com/careers", roles:["swe","data","devops"], location:"Mumbai, Bengaluru", openings:"60+", tags:["Hypergrowth"] },
  { name:"Swiggy",    domain:"swiggy.com",    logo:"https://logo.clearbit.com/swiggy.com",    logoFb:"https://swiggy.com/favicon.ico",        color:"#FC8019", type:"Foodtech · Unicorn",   careers:"https://careers.swiggy.com/", roles:["swe","android","data","ml","devops"], location:"Bengaluru", openings:"120+", tags:["Unicorn","Scale"] },
  { name:"Zomato",    domain:"zomato.com",    logo:"https://logo.clearbit.com/zomato.com",    logoFb:"https://zomato.com/favicon.ico",        color:"#E23744", type:"Foodtech · Listed",    careers:"https://www.zomato.com/careers", roles:["swe","android","data","ml"], location:"Gurugram, Bengaluru", openings:"90+", tags:["Product-Led"] },
  { name:"Paytm",     domain:"paytm.com",     logo:"https://logo.clearbit.com/paytm.com",     logoFb:"https://paytm.com/favicon.ico",         color:"#00BAF2", type:"Fintech · Listed",     careers:"https://paytm.com/careers", roles:["swe","android","data","ml","devops"], location:"Noida, Bengaluru", openings:"100+", tags:["Fintech","Scale"] },
];

/* Startups with correct role-specific search links */
const STARTUPS = [
  { name:"NeuralNest", domain:"AI/ML · HR Tech", stage:"Seed", match:72, icon:IC.brain, color:"#8b5cf6",
    desc:"Building next-gen AI tools to streamline talent acquisition for fast-growing companies.", location:"Remote + Bengaluru",
    stipend:"₹15k–25k/mo", duration:"3–6 months", roles:["ML Intern","Python Dev","Frontend Dev"],
    careers:"https://wellfound.com/jobs?q=AI+ML&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=ML+intern+AI&location=India&f_E=1" },
  { name:"GreenCycle", domain:"CleanTech · SaaS", stage:"Series A", match:63, icon:IC.chart, color:"#10b981",
    desc:"Real-time carbon footprint tracking across supply chains helping companies reach net-zero.", location:"Delhi · Remote",
    stipend:"₹20k–30k/mo", duration:"6 months", roles:["Data Analyst","Backend Dev","Product Intern"],
    careers:"https://wellfound.com/jobs?q=cleantech+data&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=cleantech+data+analyst+intern&location=India&f_E=1" },
  { name:"MedBridge", domain:"HealthTech", stage:"Series B", match:58, icon:IC.users, color:"#3b82f6",
    desc:"Making quality healthcare accessible to rural India through vernacular telemedicine.", location:"Mumbai · Bengaluru",
    stipend:"₹25k–35k/mo", duration:"3–6 months", roles:["Android Dev","React Dev","DevOps Intern"],
    careers:"https://wellfound.com/jobs?q=healthtech&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=healthtech+android+developer+intern&location=India&f_E=1" },
  { name:"EduForge", domain:"EdTech · AI", stage:"Seed", match:55, icon:IC.book, color:"#f59e0b",
    desc:"Adaptive learning platform tailoring curriculum to each student's pace using AI.", location:"Remote",
    stipend:"₹12k–20k/mo", duration:"3 months", roles:["ML Intern","Full Stack Dev","UI/UX Intern"],
    careers:"https://wellfound.com/jobs?q=edtech&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=edtech+ML+intern&location=India&f_E=1" },
  { name:"FinFlux", domain:"Fintech · Lending", stage:"Pre-Seed", match:50, icon:IC.money, color:"#ef4444",
    desc:"Alternative credit scoring providing instant loans to underserved micro-enterprises.", location:"Pune · Remote",
    stipend:"₹10k–18k/mo", duration:"3–6 months", roles:["Data Analyst","Backend Dev","Security Intern"],
    careers:"https://wellfound.com/jobs?q=fintech+lending&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=fintech+data+analyst+intern&location=India&f_E=1" },
  { name:"AgroBot", domain:"AgriTech · Robotics", stage:"Seed", match:45, icon:IC.bolt, color:"#06b6d4",
    desc:"AI-powered robots for precision farming helping small farmers boost yield and cut costs.", location:"Hyderabad",
    stipend:"₹15k–22k/mo", duration:"6 months", roles:["ML Intern","Embedded Systems","Mobile Dev"],
    careers:"https://wellfound.com/jobs?q=agritech&l=India", linkedin:"https://www.linkedin.com/jobs/search/?keywords=agritech+ML+intern+robotics&location=India&f_E=1" },
];

/* Free learning resources with real URLs */
const RESOURCES = {
  "Python":       [{t:"Python Tutorial – freeCodeCamp",tp:"YouTube",url:"https://www.youtube.com/watch?v=rfscVS0vtbw",ic:IC.yt},{t:"Python Official Docs",tp:"Docs",url:"https://docs.python.org/3/",ic:IC.book},{t:"Python Bootcamp – Coursera",tp:"Course",url:"https://www.coursera.org/learn/python",ic:IC.course}],
  "Machine Learning":[{t:"ML Crash Course – Google",tp:"Course",url:"https://developers.google.com/machine-learning/crash-course",ic:IC.course},{t:"ML Full Course – StatQuest",tp:"YouTube",url:"https://www.youtube.com/user/joshstarmer",ic:IC.yt}],
  "React":        [{t:"React Official Docs",tp:"Docs",url:"https://react.dev",ic:IC.book},{t:"React Full Course – freeCodeCamp",tp:"YouTube",url:"https://www.youtube.com/watch?v=bMknfKXIFA8",ic:IC.yt}],
  "Docker":       [{t:"Docker Getting Started",tp:"Docs",url:"https://docs.docker.com/get-started/",ic:IC.book},{t:"Docker Tutorial – TechWorld",tp:"YouTube",url:"https://www.youtube.com/watch?v=3c-iBn73dDE",ic:IC.yt}],
  "SQL":          [{t:"SQLZoo – Interactive SQL",tp:"Interactive",url:"https://sqlzoo.net/",ic:IC.course},{t:"SQL Course – freeCodeCamp",tp:"YouTube",url:"https://www.youtube.com/watch?v=HXV3zeQKqGY",ic:IC.yt}],
  "Kotlin":       [{t:"Kotlin Official Docs",tp:"Docs",url:"https://kotlinlang.org/docs/",ic:IC.book},{t:"Android Basics Kotlin – Google",tp:"Course",url:"https://developer.android.com/courses/android-basics-kotlin/course",ic:IC.course}],
  "AWS":          [{t:"AWS Free Training",tp:"Course",url:"https://aws.amazon.com/training/",ic:IC.course},{t:"AWS Full Course – YouTube",tp:"YouTube",url:"https://www.youtube.com/watch?v=k1RI5locZE4",ic:IC.yt}],
  "TensorFlow":   [{t:"TensorFlow Tutorials",tp:"Docs",url:"https://www.tensorflow.org/tutorials",ic:IC.book},{t:"TF 2.0 – freeCodeCamp",tp:"YouTube",url:"https://www.youtube.com/watch?v=tPYj3fFJGjk",ic:IC.yt}],
  "JavaScript":   [{t:"JS Full Course – freeCodeCamp",tp:"YouTube",url:"https://www.youtube.com/watch?v=PkZNo7MFNFg",ic:IC.yt},{t:"JavaScript.info",tp:"Docs",url:"https://javascript.info/",ic:IC.book}],
  "TypeScript":   [{t:"TypeScript Handbook",tp:"Docs",url:"https://www.typescriptlang.org/docs/",ic:IC.book},{t:"TypeScript Course – Fireship",tp:"YouTube",url:"https://www.youtube.com/watch?v=BCg4U1FzODs",ic:IC.yt}],
  "Kubernetes":   [{t:"Kubernetes Docs",tp:"Docs",url:"https://kubernetes.io/docs/home/",ic:IC.book},{t:"K8s Full Tutorial – TechWorld",tp:"YouTube",url:"https://www.youtube.com/watch?v=X48VuDVv0do",ic:IC.yt}],
  "Figma":        [{t:"Figma Learn",tp:"Docs",url:"https://help.figma.com/",ic:IC.book},{t:"Figma UI Design – YouTube",tp:"YouTube",url:"https://www.youtube.com/watch?v=FTFaQWZBqQ8",ic:IC.yt}],
  "default":      [{t:"Search on YouTube",tp:"YouTube",url:"https://www.youtube.com/",ic:IC.yt},{t:"Coursera Free Courses",tp:"Course",url:"https://www.coursera.org/",ic:IC.course},{t:"Dev Docs",tp:"Docs",url:"https://devdocs.io/",ic:IC.book}]
};

const SAMPLES = {
  tech:`John Smith | john@email.com\nSKILLS: JavaScript, React, Node.js, Python, SQL, Git, HTML, CSS, REST API, Docker, MongoDB, TypeScript, Express.js, AWS\nEXP: 2yrs fullstack developer. Built REST APIs and React dashboards.`,
  data:`Priya Sharma | priya@email.com\nSKILLS: Python, SQL, Pandas, NumPy, Tableau, Power BI, Excel, Machine Learning, Scikit-learn, Data Analysis, Git\nEXP: Data intern. EDA, dashboards, SQL queries.`,
  android:`Rahul Verma | rahul@dev.com\nSKILLS: Android Development, Kotlin, Java, Firebase, REST API, Git, SQL, Figma\nEXP: Android developer intern. Built 3 Play Store apps.`
};

/* ══════════════════════════════════════════════════
   AUTH
══════════════════════════════════════════════════ */
function getUsers() { return JSON.parse(localStorage.getItem("sb_users") || "[]"); }
function saveUsers(u) { localStorage.setItem("sb_users", JSON.stringify(u)); }
function getSession() { try { return JSON.parse(sessionStorage.getItem("sb_session")); } catch { return null; } }
function setSession(u) { S.user = u; sessionStorage.setItem("sb_session", JSON.stringify(u)); }
function clearSession() { S.user = null; sessionStorage.removeItem("sb_session"); }

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const pass  = document.getElementById("reg-password").value;
  const conf  = document.getElementById("reg-confirm").value;
  if (name.length < 2)  return showToast("Name must be at least 2 characters.", "error");
  if (!email.includes("@")) return showToast("Enter a valid email.", "error");
  if (pass.length < 6)  return showToast("Password must be at least 6 characters.", "error");
  if (pass !== conf)    return showToast("Passwords do not match.", "error");
  const users = getUsers();
  if (users.find(u => u.email === email)) return showToast("Email already registered.", "error");
  users.push({ id: Date.now(), name, email, password: pass });
  saveUsers(users);
  showToast("Account created! Sign in now.", "success");
  setTimeout(() => {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
  }, 1200);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass  = document.getElementById("login-password").value;
  const user  = getUsers().find(u => u.email === email && u.password === pass);
  if (!user) return showToast("Invalid email or password.", "error");
  setSession(user);
  showToast("Welcome back, " + user.name.split(" ")[0] + "!", "success");
  setTimeout(() => window.location.href = "dashboard.html", 700);
}

/* ══════════════════════════════════════════════════
   DASHBOARD INIT
══════════════════════════════════════════════════ */
function initDashboard() {
  const user = getSession();
  if (!user) return window.location.href = "index.html";
  S.user = user;

  const initials = user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2);
  document.querySelectorAll(".js-username").forEach(el => el.textContent = user.name);
  document.querySelectorAll(".js-email").forEach(el => el.textContent = user.email);
  document.querySelectorAll(".js-avatar").forEach(el => el.textContent = initials);

  document.querySelectorAll(".nav-item[data-section]").forEach(el => {
    el.addEventListener("click", () => navigateTo(el.dataset.section));
  });
  document.getElementById("logoutBtn").addEventListener("click", () => {
    clearSession(); window.location.href = "index.html";
  });
  document.getElementById("sidebarToggle").addEventListener("click", toggleSidebar);
  document.getElementById("sidebarOverlay").addEventListener("click", closeSidebar);

  // Resume upload listeners — pass actual File object so PDF.js can read it
  const fileInput = document.getElementById("resumeFileInput");
  fileInput?.addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      showToast("Only PDF files are accepted. Please upload a PDF resume.", "error");
      e.target.value = "";
      return;
    }
    processResume(f.name, null, f);
  });
  const zone = document.getElementById("uploadZone");
  zone?.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("drag-over"); });
  zone?.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
  zone?.addEventListener("drop", e => {
    e.preventDefault(); zone.classList.remove("drag-over");
    const f = e.dataTransfer.files[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      showToast("Only PDF files are accepted. Please upload a PDF resume.", "error");
      return;
    }
    processResume(f.name, null, f);
  });
  document.querySelectorAll(".sample-btn").forEach(btn => {
    btn.addEventListener("click", () => processResume(`sample_${btn.dataset.type}.pdf`, SAMPLES[btn.dataset.type], null));
  });

  // Chat
  initChat();
  // Companies
  renderCompanies(null);
  buildCompanyFilters();
  // Startups
  renderInternships();
  // Job roles panel
  renderJobRolesPanel();

  navigateTo("dashboard");

  // Check if backend is online
  checkBackend();
}

async function checkBackend() {
  try {
    const r = await fetch(`${API_BASE}/api/health`, { signal: AbortSignal.timeout(3000) });
    S.serverOnline = r.ok;
  } catch { S.serverOnline = false; }
}

const BREADCRUMBS = {
  dashboard: ["Main", "Overview"],
  resume:    ["Analysis", "Resume Analysis"],
  jobs:      ["Analysis", "Job Recommendations"],
  skillgap:  ["Analysis", "Skill Gap"],
  companies: ["Connect", "Companies"],
  internship: ["Connect", "Internships"],
  chat:      ["Tools", "AI Assistant"],
};

function navigateTo(section) {
  S.activeSection = section;
  document.querySelectorAll(".nav-item[data-section]").forEach(el => {
    el.classList.toggle("active", el.dataset.section === section);
  });
  document.querySelectorAll(".section-panel").forEach(el => {
    el.classList.toggle("active", el.id === `panel-${section}`);
  });
  // Update breadcrumb
  const crumb = BREADCRUMBS[section] || ["Main", "Overview"];
  const bc = document.getElementById("topbarBreadcrumb");
  if (bc) bc.innerHTML = `${crumb[0]} · <span>${crumb[1]}</span>`;
  // Always re-render jobs panel with latest skills when navigating to jobs
  if (section === "jobs") renderJobRolesPanel();
  closeSidebar();
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("show");
}
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
}

/* ══════════════════════════════════════════════════
   RESUME PROCESSING
══════════════════════════════════════════════════ */
/* ── Smart skill aliases — maps variations → canonical skill name ── */
const SKILL_ALIASES = {
  // JavaScript variations
  "js":"JavaScript","javascript":"JavaScript","es6":"JavaScript","es2015":"JavaScript","ecmascript":"JavaScript","node":"Node.js","nodejs":"Node.js","node.js":"Node.js","expressjs":"Express.js","express":"Express.js","react.js":"React","reactjs":"React","vue.js":"Vue.js","vuejs":"Vue.js","angular.js":"Angular","angularjs":"Angular","typescript":"TypeScript","ts":"TypeScript",
  // Python variations
  "python3":"Python","python2":"Python","py":"Python","django rest":"Django","flask rest":"Flask",
  // Data Science
  "pandas":"Pandas","numpy":"NumPy","np":"NumPy","sklearn":"Scikit-learn","scikit learn":"Scikit-learn","scikit-learn":"Scikit-learn","tensorflow":"TensorFlow","tf":"TensorFlow","pytorch":"PyTorch","torch":"PyTorch","ml":"Machine Learning","machine learning":"Machine Learning","deep learning":"Machine Learning","nlp":"Machine Learning","natural language processing":"Machine Learning","computer vision":"Machine Learning","data analysis":"Data Analysis","data analytics":"Data Analysis","data visualization":"Tableau","tableau":"Tableau","power bi":"Power BI","powerbi":"Power BI","microsoft power bi":"Power BI","excel":"Excel","ms excel":"Excel","microsoft excel":"Excel","matplotlib":"Pandas","seaborn":"Pandas","plotly":"Tableau",
  // Databases
  "mysql":"MySQL","postgresql":"PostgreSQL","postgres":"PostgreSQL","mongodb":"MongoDB","mongo":"MongoDB","firebase":"Firebase","redis":"Redis","elasticsearch":"Elasticsearch","sql":"SQL","nosql":"MongoDB","sqlite":"SQL",
  // Cloud & DevOps
  "aws":"AWS","amazon web services":"AWS","azure":"Azure","microsoft azure":"Azure","gcp":"GCP","google cloud":"GCP","docker":"Docker","kubernetes":"Kubernetes","k8s":"Kubernetes","ci/cd":"CI/CD","cicd":"CI/CD","jenkins":"CI/CD","github actions":"CI/CD","gitlab ci":"CI/CD","terraform":"DevOps","ansible":"DevOps","devops":"DevOps","linux":"Linux","bash":"Bash","shell scripting":"Bash","shell":"Bash",
  // Mobile
  "android":"Android Development","android development":"Android Development","android studio":"Android Development","kotlin":"Kotlin","swift":"Swift","ios":"iOS","flutter":"Flutter","react native":"React Native","xamarin":"React Native",
  // Web
  "html":"HTML","html5":"HTML","css":"CSS","css3":"CSS","tailwind":"Tailwind CSS","tailwindcss":"Tailwind CSS","bootstrap":"Bootstrap","sass":"CSS","scss":"CSS","graphql":"GraphQL","rest":"REST API","rest api":"REST API","restful":"REST API","api":"REST API","web services":"REST API",
  // Tools
  "git":"Git","github":"GitHub","gitlab":"Git","figma":"Figma","sketch":"Figma","xd":"Figma","adobe xd":"Figma","jira":"Agile","agile":"Agile","scrum":"Scrum","kanban":"Agile","product management":"Product Management","product manager":"Product Management","c++":"C++","cpp":"C++","c#":"C#","csharp":"C#",".net":"​.NET","dotnet":".NET","spring":"Spring Boot","spring boot":"Spring Boot",
  // Soft skills
  "team lead":"Leadership","leadership":"Leadership","communication":"Communication","problem solving":"Problem Solving","problem-solving":"Problem Solving",
};

/* ── Negation patterns — skip skills preceded by these ── */
const NEGATION = ["no experience in","no knowledge of","not familiar with","lack of","without","never used","not used","unfamiliar with","no background in","learning ","beginner in ","new to ","studying ","currently learning"];

/* ── Smart extractor: reads real text from resume ── */
function extractSkillsFromText(rawText) {
  if (!rawText || rawText.trim().length < 30) return [];

  const text = rawText.toLowerCase();
  const found = new Set();

  // 1. Check SKILLS_DB canonical names directly (case-insensitive word boundary)
  for (const skill of SKILLS_DB) {
    const lower = skill.toLowerCase();
    // Build a regex: word boundary around the skill name
    const escaped = lower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s\\-\\.]+");
    const regex = new RegExp(`(?<![a-z0-9])(${escaped})(?![a-z0-9])`, "i");
    const match = regex.exec(text);
    if (match) {
      // Check negation context — look 40 chars before the match
      const before = text.slice(Math.max(0, match.index - 50), match.index);
      const negated = NEGATION.some(n => before.includes(n));
      if (!negated) found.add(skill);
    }
  }

  // 2. Check aliases — map abbreviations/variants → canonical names
  for (const [alias, canonical] of Object.entries(SKILL_ALIASES)) {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s\\-\\.]+");
    const regex = new RegExp(`(?<![a-z0-9])(${escaped})(?![a-z0-9])`, "i");
    const match = regex.exec(text);
    if (match) {
      const before = text.slice(Math.max(0, match.index - 50), match.index);
      const negated = NEGATION.some(n => before.includes(n));
      if (!negated && SKILLS_DB.includes(canonical)) found.add(canonical);
    }
  }

  // 3. Validate: must be a real resume — needs at least 3 skills or has resume keywords
  const resumeKeywords = ["experience","education","skills","project","work","university","college","degree","internship","bachelor","master","b.tech","b.e.","gpa","cgpa","certification","summary","objective"];
  const isResume = resumeKeywords.some(kw => text.includes(kw));
  const skillsArray = [...found];

  if (!isResume && skillsArray.length < 3) {
    return null; // signal: not a resume
  }

  return skillsArray;
}

/* ── Read PDF text using PDF.js CDN ── */
async function readPDFText(file) {
  return new Promise((resolve, reject) => {
    // Load PDF.js from CDN if not already loaded
    if (!window.pdfjsLib) {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        extractTextFromPDF(file, resolve, reject);
      };
      script.onerror = () => reject(new Error("PDF.js failed to load"));
      document.head.appendChild(script);
    } else {
      extractTextFromPDF(file, resolve, reject);
    }
  });
}

async function extractTextFromPDF(file, resolve, reject) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(" ");
      fullText += pageText + "\n";
    }
    resolve(fullText);
  } catch (err) {
    reject(err);
  }
}

/* ── Show upload loading animation ── */
function showUploadLoading(filename) {
  const zone = document.getElementById("uploadZone");
  if (!zone) return;
  zone.innerHTML = `
    <div class="upload-icon" style="animation:spin 1.4s linear infinite">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-.18-9.46"/></svg>
    </div>
    <div class="upload-title">Reading your resume...</div>
    <div class="upload-hint">${filename}</div>
    <div class="prog-wrap" style="max-width:240px;margin:1rem auto 0"><div class="prog-bar" id="uploadProg" style="width:0%"></div></div>`;
  if (!document.getElementById("spinStyle")) {
    const s = document.createElement("style");
    s.id = "spinStyle";
    s.textContent = "@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}";
    document.head.appendChild(s);
  }
  let p = 0;
  return setInterval(() => {
    p += Math.random() * 12 + 4; if (p >= 90) p = 90;
    const bar = document.getElementById("uploadProg"); if (bar) bar.style.width = p + "%";
  }, 200);
}

/* ── Main processResume — now reads actual PDF text ── */
async function processResume(filename, presetText = null, fileObj = null) {
  const iv = showUploadLoading(filename);

  try {
    let extractedText = presetText;

    // If a real file was uploaded, read it with PDF.js
    if (fileObj && !presetText) {
      try {
        extractedText = await readPDFText(fileObj);
      } catch (pdfErr) {
        clearInterval(iv);
        showToast("Could not read PDF. Make sure it's a text-based PDF (not a scanned image).", "error");
        resetResume();
        return;
      }
    }

    // Finish progress bar
    clearInterval(iv);
    const bar = document.getElementById("uploadProg"); if (bar) bar.style.width = "100%";

    await new Promise(r => setTimeout(r, 400)); // brief pause for UX

    // Extract skills from the real text
    const skills = extractSkillsFromText(extractedText || "");

    // Validate: is it actually a resume?
    if (skills === null || skills.length === 0) {
      showToast("This doesn't look like a resume. Please upload a proper PDF resume with skills and experience.", "error");
      resetResume();
      return;
    }

    S.skills = skills; S.uploaded = true;
    showResumeResults(skills, filename);
    document.getElementById("statSkills").textContent = skills.length;
    const matched = ROLES.filter(r => score(r, skills) >= 25);
    document.getElementById("statRoles").textContent = matched.length;
    fetchAndShowLiveJobs(skills);
    // Refresh job panel so it shows real scores immediately after upload
    renderJobRolesPanel();
    showToast(`Resume analyzed — ${skills.length} skills detected.`, "success");

  } catch (err) {
    clearInterval(iv);
    showToast("Something went wrong reading the file. Try again.", "error");
    resetResume();
  }
}

/* Default scores shown before resume upload — realistic market averages */
const DEFAULT_SCORES = {
  swe:62, data:58, ds:54, android:50, ml:48, pm:52,
  devops:55, ba:56, marketing:60, leadgen:58, finance:53, hr:57
};

function score(role, userSkills) {
  // No resume uploaded yet — show default market-average scores
  if (!userSkills || !userSkills.length) {
    return DEFAULT_SCORES[role.id] || 50;
  }
  // Resume uploaded — calculate real score
  const req  = role.required || [];
  const nice = role.nice || [];
  if (req.length === 0) return 0;
  const reqMatched  = req.filter(s => userSkills.some(u => u.toLowerCase() === s.toLowerCase())).length;
  const niceMatched = nice.filter(s => userSkills.some(u => u.toLowerCase() === s.toLowerCase())).length;
  const totalWeight = req.length + nice.length * 0.5;
  const matchWeight = reqMatched + niceMatched * 0.5;
  return Math.round((matchWeight / totalWeight) * 100);
}

function showResumeResults(skills, filename) {
  document.getElementById("resumeUploadView").classList.add("hidden");
  document.getElementById("resumeResultView").classList.remove("hidden");
  document.getElementById("resumeFilename").textContent = `Analyzed ${filename} · ${skills.length} skills detected`;

  const sorted = ROLES.map(r => ({ ...r, pct: score(r, skills) })).sort((a,b) => b.pct - a.pct);
  const top = sorted[0];

  document.getElementById("topMatchName").textContent = top.title;
  document.getElementById("topMatchName").dataset.roleId = top.id;
  document.getElementById("topMatchDesc").textContent = top.desc;
  document.getElementById("topMatchPct").textContent = top.pct + "%";
  document.getElementById("topMatchBar").style.width = top.pct + "%";
  document.getElementById("topMatchSalary").textContent = top.salary;

  const metaRoles = sorted.filter(r => r.pct >= 25).length;
  document.getElementById("metaRoles").textContent = metaRoles;
  document.getElementById("miniRoles").textContent = metaRoles;

  // Skills cloud — show first 12 with +N more
  const shown = skills.slice(0, 12);
  const extra = skills.length - shown.length;
  document.getElementById("skillsCloud").innerHTML =
    shown.map(s => `<span class="skill-tag st-neutral">+ ${s}</span>`).join("") +
    (extra > 0 ? `<span class="skill-tag st-plus">+${extra} more...</span>` : "");

  // Role cards
  const grid = document.getElementById("roleCardsGrid");
  grid.innerHTML = sorted.map(r => {
    const pctColor = r.pct >= 60 ? "var(--green)" : r.pct >= 40 ? "var(--accent)" : "var(--orange)";
    const barClass = r.pct >= 60 ? "green" : r.pct >= 40 ? "" : "orange";
    const demandClass = r.demand === "High" ? "demand-high" : "demand-moderate";
    return `<div class="role-card">
      <div class="role-top">
        <div class="role-icon ${r.iconClass}">${r.icon}</div>
        <div class="role-info">
          <div class="role-name">${r.title}</div>
          <div class="role-pct-sm" style="color:${pctColor}">${r.pct}% Match</div>
        </div>
      </div>
      <div class="prog-wrap"><div class="prog-bar ${barClass}" style="width:${r.pct}%"></div></div>
      <div class="role-meta">
        <span class="role-demand ${demandClass}">${r.demand} Demand</span>
        <span>${IC.money} ${r.salary}</span>
      </div>
      <div class="role-actions">
        <button class="btn btn-primary btn-sm" onclick="analyzeGap('${r.id}')">Analyze Gap</button>
        <button class="btn btn-ghost btn-sm" onclick="findCompanies('${r.id}')">Find Companies</button>
      </div>
    </div>`;
  }).join("");
}

function resetResume() {
  S.skills = []; S.uploaded = false;
  document.getElementById("resumeUploadView").classList.remove("hidden");
  document.getElementById("resumeResultView").classList.add("hidden");
  // Re-bind listeners
  const zone = document.getElementById("uploadZone");
  zone.innerHTML = `
    <input type="file" accept=".pdf" id="resumeFileInput"/>
    <div class="upload-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg></div>
    <div class="upload-title">Drop your resume here</div>
    <div class="upload-hint">PDF format only · Max 10MB</div>
    <button class="btn btn-primary btn-sm" onclick="document.getElementById('resumeFileInput').click();event.stopPropagation()">Browse Files</button>`;
  document.getElementById("resumeFileInput").addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      showToast("Only PDF files are accepted. Please upload a PDF resume.", "error");
      e.target.value = "";
      return;
    }
    processResume(f.name, null, f);
  });
}

/* ══════════════════════════════════════════════════
   LIVE JOBS (Remotive backend + fallback links)
══════════════════════════════════════════════════ */
async function fetchAndShowLiveJobs(skills) {
  const loading = document.getElementById("liveJobsLoading");
  const grid    = document.getElementById("liveJobsGrid");
  if (!loading || !grid) return;

  // Pick top 2 roles by match score for search
  const topRoles = ROLES.map(r => ({ ...r, pct: score(r, skills) }))
    .sort((a,b) => b.pct - a.pct).slice(0, 2);

  loading.style.display = "block";
  grid.style.display = "none";

  try {
    if (!S.serverOnline) await checkBackend();
    if (!S.serverOnline) throw new Error("Server offline");

    const queries = topRoles.map(r => fetch(`${API_BASE}/api/jobs?query=${encodeURIComponent(r.searchQ)}&limit=4`).then(r => r.json()));
    const results = await Promise.all(queries);
    const allJobs = results.flatMap(r => r.jobs || []);
    const unique  = allJobs.filter((j,i,a) => a.findIndex(x => x.id === j.id) === i).slice(0, 9);

    if (unique.length) {
      loading.style.display = "none";
      grid.style.display = "grid";
      grid.innerHTML = unique.map(job => renderLiveJobCard(job)).join("");
      return;
    }
    throw new Error("No jobs returned");
  } catch {
    // Fallback: show real job search links for each top role
    loading.style.display = "none";
    grid.style.display = "grid";
    grid.innerHTML = topRoles.map(r => renderJobLinkCard(r, skills)).join("");
  }
}

function renderLiveJobCard(job) {
  const logoHtml = job.logo
    ? `<img src="${job.logo}" alt="${job.company}" onerror="this.parentElement.innerHTML='<span style=font-size:1.2rem;font-weight:700;color:var(--accent)>${job.company[0]}</span>'">`
    : `<span style="font-size:1.1rem;font-weight:700;color:var(--accent)">${job.company ? job.company[0] : "?"}</span>`;
  const tags = (job.tags || []).slice(0, 3);
  return `<div class="job-card">
    <div class="job-card-top">
      <div class="job-logo">${logoHtml}</div>
      <div style="flex:1">
        <div class="job-title">${job.title}</div>
        <div class="job-company">${job.company}</div>
      </div>
    </div>
    <div class="job-desc">${job.description}</div>
    ${tags.length ? `<div class="job-tags">${tags.map(t => `<span class="job-tag">${t}</span>`).join("")}</div>` : ""}
    <div class="job-footer">
      <span class="job-location">${IC.pin} ${job.location}</span>
      ${job.salary && job.salary !== "Not specified" ? `<span>${IC.money} ${job.salary}</span>` : ""}
    </div>
    <a href="${job.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm btn-full" style="margin-top:0.25rem">
      Apply Now ${IC.ext}
    </a>
  </div>`;
}

function renderJobLinkCard(role, skills) {
  const pct = score(role, skills);
  return `<div class="job-card">
    <div class="job-card-top">
      <div class="role-icon ${role.iconClass}" style="width:46px;height:46px">${role.icon}</div>
      <div style="flex:1">
        <div class="job-title">${role.title}</div>
        <div class="job-company" style="color:var(--accent);font-weight:600">${pct}% Match with your skills</div>
      </div>
    </div>
    <div class="job-desc">Find live ${role.title} openings across India and globally. Search on multiple platforms:</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.25rem">
      <a href="${role.linkedin}" target="_blank" class="link-btn lb-linkedin">${IC.linkedin} LinkedIn</a>
      <a href="${role.naukri}" target="_blank" class="link-btn lb-naukri">N Naukri</a>
      <a href="${role.indeed}" target="_blank" class="link-btn lb-indeed">Indeed</a>
      <a href="${role.unstop}" target="_blank" class="link-btn lb-remotive">&#9889; Unstop</a>
    </div>
    <div class="job-footer" style="margin-top:0.5rem">
      <span class="role-demand ${role.demand==='High'?'demand-high':'demand-moderate'}">${role.demand} Demand</span>
      <span>${role.salary} · ${role.salaryGlobal}</span>
    </div>
  </div>`;
}

/* ══════════════════════════════════════════════════
   JOB ROLES PANEL (panel-jobs)
══════════════════════════════════════════════════ */
function renderJobRolesPanel() {
  const panel = document.getElementById("jobRolesPanel");
  if (!panel) return;
  const sorted = ROLES.map(r => ({ ...r, pct: score(r, S.skills) })).sort((a,b) => b.pct - a.pct);
  panel.innerHTML = sorted.map(r => {
    const pctColor = r.pct >= 60 ? "var(--green)" : r.pct >= 40 ? "var(--accent)" : "var(--orange)";
    const barClass = r.pct >= 60 ? "green" : r.pct >= 40 ? "" : "orange";
    return `<div class="role-card" style="margin-bottom:0.85rem">
      <div class="role-top">
        <div class="role-icon ${r.iconClass}">${r.icon}</div>
        <div class="role-info">
          <div class="role-name">${r.title}</div>
          <div class="role-pct-sm" style="color:${pctColor}">${r.pct}% Match</div>
        </div>
      </div>
      <div class="prog-wrap"><div class="prog-bar ${barClass}" style="width:${r.pct}%"></div></div>
      <div class="role-meta">
        <span class="role-demand ${r.demand==='High'?'demand-high':'demand-moderate'}">${r.demand} Demand</span>
        <span>${r.salary}</span>
      </div>
      <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.25rem">${r.desc}</div>
      <div class="role-actions">
        <button class="btn btn-primary btn-sm" onclick="analyzeGap('${r.id}')">Analyze Gap</button>
        <button class="btn btn-ghost btn-sm" onclick="findCompanies('${r.id}')">Find Companies</button>
      </div>
      <div style="margin-top:0.65rem">
        <p style="font-size:0.75rem;font-weight:600;color:var(--text-muted);margin-bottom:0.4rem">FIND OPENINGS ON:</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem">
          <a href="${r.linkedin}" target="_blank" class="link-btn lb-linkedin">${IC.linkedin} LinkedIn</a>
          <a href="${r.naukri}" target="_blank" class="link-btn lb-naukri">N Naukri</a>
          <a href="${r.indeed}" target="_blank" class="link-btn lb-indeed">Indeed</a>
          <a href="${r.unstop}" target="_blank" class="link-btn lb-remotive">&#9889; Unstop</a>
        </div>
      </div>
    </div>`;
  }).join("");

  // Openings panel — fetch from backend
  const openPanel = document.getElementById("jobOpeningsPanel");
  if (!S.uploaded) {
    openPanel.innerHTML = `<div class="card"><div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width:48px;height:48px;margin:0 auto 1rem;opacity:.3"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg><div class="empty-title">Upload resume to see live jobs</div><div class="empty-desc">We'll match live job openings to your skill profile automatically.</div></div></div>`;
  } else {
    fetchLiveJobsForPanel(openPanel);
  }
}

async function fetchLiveJobsForPanel(panel) {
  panel.innerHTML = `<div style="color:var(--text-muted);font-size:0.875rem;padding:1rem 0">Fetching live openings...</div>`;
  try {
    if (!S.serverOnline) await checkBackend();
    if (!S.serverOnline) throw new Error("offline");
    const topRole = ROLES.map(r => ({...r, pct:score(r,S.skills)})).sort((a,b)=>b.pct-a.pct)[0];
    const res = await fetch(`${API_BASE}/api/jobs?query=${encodeURIComponent(topRole.searchQ)}&limit=6`);
    const data = await res.json();
    if (data.jobs?.length) {
      panel.innerHTML = data.jobs.map(j => renderLiveJobCard(j)).join("");
    } else throw new Error("no jobs");
  } catch {
    const topRoles = ROLES.map(r=>({...r,pct:score(r,S.skills)})).sort((a,b)=>b.pct-a.pct).slice(0,3);
    panel.innerHTML = topRoles.map(r => renderJobLinkCard(r, S.skills)).join("");
  }
}

/* ══════════════════════════════════════════════════
   SKILL GAP
══════════════════════════════════════════════════ */
function initSkillGap() {
  const sel = document.getElementById("roleSelector");
  if (!sel) return;
  sel.innerHTML = ROLES.map(r => `<option value="${r.id}">${r.title}</option>`).join("");
}

function renderSkillGap(roleId) {
  const role = ROLES.find(r => r.id === roleId); if (!role) return;
  const pct     = score(role, S.skills);
  // Case-insensitive match — same logic as score()
  const userLower = S.skills.map(u => u.toLowerCase());
  const present = role.required.filter(s => userLower.includes(s.toLowerCase()));
  const missing = role.required.filter(s => !userLower.includes(s.toLowerCase()));

  document.getElementById("gapContent").classList.remove("hidden");
  document.getElementById("gapPrompt").classList.add("hidden");
  document.getElementById("gapRoleTitle").textContent = role.title;
  document.getElementById("gapScore").textContent = pct + "%";
  document.getElementById("gapProgressBar").style.width = pct + "%";
  document.getElementById("gapPresent").textContent = present.length;
  document.getElementById("gapMissing").textContent = missing.length;

  document.getElementById("presentSkillsList").innerHTML = present.length
    ? present.map(s => `<span class="skill-tag st-have">${IC.check}${s}</span>`).join("")
    : `<p style="color:var(--text-muted);font-size:0.875rem">Upload your resume to see your matching skills.</p>`;

  document.getElementById("missingSkillsList").innerHTML = missing.length
    ? missing.map(s => `<span class="skill-tag st-missing">${IC.x}${s}</span>`).join("")
    : `<span class="badge b-green" style="padding:0.4rem 1rem">You have all required skills!</span>`;

  const resEl = document.getElementById("learningResources");
  if (missing.length) {
    resEl.innerHTML = missing.slice(0, 5).map(skill => {
      const resources = RESOURCES[skill] || RESOURCES["default"];
      return `<div style="margin-bottom:1rem">
        <p style="font-size:0.85rem;font-weight:600;color:var(--text-primary);margin-bottom:0.45rem">Learn <strong>${skill}</strong></p>
        ${resources.map(r => `
          <a href="${r.url}" target="_blank" rel="noopener" class="resource-card">
            <div class="resource-icon">${r.ic}</div>
            <div><div class="resource-title">${r.t}</div><div class="resource-type">${r.tp}</div></div>
            <div class="resource-arrow">${IC.ext}</div>
          </a>`).join("")}
      </div>`;
    }).join("");
  } else {
    resEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem">You're well-prepared for ${role.title}! Consider also learning: ${(role.nice||[]).join(", ")} to stand out.</p>`;
  }
}

/* ══════════════════════════════════════════════════
   COMPANIES
══════════════════════════════════════════════════ */
function buildCompanyFilters() {
  const wrap = document.getElementById("companyFilters");
  if (!wrap) return;
  const filters = [
    { label:"All", role:"all" },
    { label:"Software Engineer", role:"swe" },
    { label:"Data Analyst", role:"data" },
    { label:"Data Scientist", role:"ds" },
    { label:"ML Engineer", role:"ml" },
    { label:"Android Dev", role:"android" },
    { label:"DevOps", role:"devops" },
    { label:"Product Manager", role:"pm" },
    { label:"Business Analyst", role:"ba" },
    { label:"Digital Marketing", role:"marketing" },
    { label:"Lead Generation", role:"leadgen" },
  ];
  wrap.innerHTML = filters.map((f,i) => `
    <button class="btn btn-sm ${i===0?'btn-primary filter-active':'btn-ghost'}" data-filter="${f.role}" onclick="filterCompanies('${f.role}',this)">${f.label}</button>
  `).join("");
}

function filterCompanies(role, btn) {
  document.querySelectorAll("#companyFilters button").forEach(b => {
    b.classList.remove("btn-primary","filter-active");
    b.classList.add("btn-ghost");
  });
  btn.classList.remove("btn-ghost");
  btn.classList.add("btn-primary","filter-active");
  renderCompanies(role === "all" ? null : role);
}

function renderCompanies(filterRole) {
  const grid = document.getElementById("companiesGrid"); if (!grid) return;
  const list = filterRole ? COMPANIES.filter(c => c.roles.includes(filterRole)) : COMPANIES;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width:48px;height:48px;margin:0 auto 1rem;opacity:.3"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><div class="empty-title">No companies found</div></div>`;
    return;
  }
  const roles = ROLES;
  grid.innerHTML = list.map(c => {
    const roleLabels = c.roles.map(rid => {
      const r = roles.find(x => x.id === rid); return r ? r.title : rid;
    });
    return `<div class="company-card">
      <div style="display:flex;align-items:center;gap:0.9rem">
        <div class="company-logo-wrap" style="background:${c.color}18;border-color:${c.color}30">
          <img src="${c.logo}" alt="${c.name}"
            onerror="this.onerror=null;this.src='${c.logoFb}';this.onerror=function(){this.style.display='none';this.nextElementSibling.style.display='flex'}"
            style="width:100%;height:100%;object-fit:contain;padding:6px"/>
          <span style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-weight:800;font-size:1.2rem;color:${c.color}">${c.name[0]}</span>
        </div>
        <div>
          <div class="company-name">${c.name}</div>
          <div class="company-type">${c.type}</div>
        </div>
      </div>
      <div class="company-info">${IC.pin}${c.location}</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.35rem">
        ${roleLabels.slice(0,3).map(r => `<span class="badge b-blue" style="font-size:0.72rem">${r}</span>`).join("")}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.82rem;color:var(--text-muted)">
        <span style="font-weight:600;color:var(--text-secondary)">${c.openings} openings</span>
        <div style="display:flex;gap:0.3rem">${c.tags.map(t => `<span class="badge b-purple" style="font-size:0.68rem">${t}</span>`).join("")}</div>
      </div>
      <div style="display:flex;gap:0.5rem">
        <a href="${c.careers}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="flex:1;justify-content:center">
          View Careers ${IC.ext}
        </a>
        <button class="btn btn-ghost btn-sm" onclick="openJobSearch('${c.name}','${c.roles[0]}')" title="Search jobs on multiple platforms">${IC.linkedin}</button>
      </div>
    </div>`;
  }).join("");
}

/* ── JOB SEARCH MODAL ── */
function openJobSearch(company, roleId) {
  const role = ROLES.find(r => r.id === roleId) || ROLES[0];
  const q = encodeURIComponent(company + " " + role.title);
  const qRole = encodeURIComponent(role.title + " India");

  const existing = document.getElementById("jobSearchModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "jobSearchModal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:9000;display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(4px)";
  modal.innerHTML = `
    <div style="background:var(--bg-card);border-radius:20px;padding:2rem;max-width:440px;width:100%;box-shadow:0 24px 64px rgba(0,0,0,0.35);border:1px solid var(--border)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem">
        <div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:1.1rem;font-weight:800;color:var(--text-primary)">Find Jobs at ${company}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px">Choose a platform to search on</div>
        </div>
        <button onclick="document.getElementById('jobSearchModal').remove()" style="background:var(--bg-input);border:none;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:1.1rem;color:var(--text-muted);display:flex;align-items:center;justify-content:center">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.7rem">
        <a href="https://www.linkedin.com/jobs/search/?keywords=${q}&location=India" target="_blank" rel="noopener"
          style="display:flex;align-items:center;gap:1rem;padding:0.9rem 1.1rem;border-radius:12px;border:1.5px solid #0077b530;background:#0077b508;text-decoration:none;transition:all 0.2s"
          onmouseover="this.style.background='#0077b514'" onmouseout="this.style.background='#0077b508'">
          <div style="width:36px;height:36px;background:#0077b5;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${IC.linkedin.replace('currentColor','#fff')}</div>
          <div><div style="font-weight:600;font-size:0.9rem;color:#0077b5">LinkedIn Jobs</div><div style="font-size:0.75rem;color:var(--text-muted)">${company} ${role.title} openings</div></div>
          <div style="margin-left:auto;color:var(--text-muted)">${IC.ext}</div>
        </a>
        <a href="https://www.naukri.com/${role.title.toLowerCase().replace(/ /g,'-')}-jobs-in-${company.toLowerCase()}" target="_blank" rel="noopener"
          style="display:flex;align-items:center;gap:1rem;padding:0.9rem 1.1rem;border-radius:12px;border:1.5px solid #ff755530;background:#ff755508;text-decoration:none;transition:all 0.2s"
          onmouseover="this.style.background='#ff755514'" onmouseout="this.style.background='#ff755508'">
          <div style="width:36px;height:36px;background:#ff7555;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:800;font-size:0.7rem;color:#fff">N</div>
          <div><div style="font-weight:600;font-size:0.9rem;color:#ff7555">Naukri.com</div><div style="font-size:0.75rem;color:var(--text-muted)">India's #1 job portal</div></div>
          <div style="margin-left:auto;color:var(--text-muted)">${IC.ext}</div>
        </a>
        <a href="https://in.indeed.com/jobs?q=${q}&l=India" target="_blank" rel="noopener"
          style="display:flex;align-items:center;gap:1rem;padding:0.9rem 1.1rem;border-radius:12px;border:1.5px solid #2557a730;background:#2557a708;text-decoration:none;transition:all 0.2s"
          onmouseover="this.style.background='#2557a714'" onmouseout="this.style.background='#2557a708'">
          <div style="width:36px;height:36px;background:#2557a7;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:800;font-size:0.7rem;color:#fff">In</div>
          <div><div style="font-weight:600;font-size:0.9rem;color:#2557a7">Indeed</div><div style="font-size:0.75rem;color:var(--text-muted)">Browse all openings</div></div>
          <div style="margin-left:auto;color:var(--text-muted)">${IC.ext}</div>
        </a>
        <a href="${COMPANIES.find(c=>c.name===company)?.careers||'#'}" target="_blank" rel="noopener"
          style="display:flex;align-items:center;gap:1rem;padding:0.9rem 1.1rem;border-radius:12px;border:1.5px solid var(--accent-border);background:var(--accent-soft);text-decoration:none;transition:all 0.2s"
          onmouseover="this.style.background='var(--bg-tag)'" onmouseout="this.style.background='var(--accent-soft)'">
          <div style="width:36px;height:36px;background:var(--accent-grad);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${IC.bolt.replace('currentColor','#fff')}</div>
          <div><div style="font-weight:600;font-size:0.9rem;color:var(--accent)">${company} Careers Page</div><div style="font-size:0.75rem;color:var(--text-muted)">Official job portal</div></div>
          <div style="margin-left:auto;color:var(--text-muted)">${IC.ext}</div>
        </a>
      </div>
    </div>`;
  modal.addEventListener("click", e => { if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

/* ══════════════════════════════════════════════════
   STARTUPS
══════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════
   INTERNSHIPS DATA & RENDER
══════════════════════════════════════════════════ */
const INTERNSHIP_DOMAINS = [
  {
    id:"tech", title:"Software Development", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    color:"#4f46e5", badge:"Tech", desc:"Web dev, mobile apps, backend, full-stack",
    skills:["JavaScript","Python","React","Node.js","Flutter","Android Development"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/software-development-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=software+developer+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/software-developer-intern-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=software+developer", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=software+developer+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"data", title:"Data Science & Analytics", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    color:"#8b5cf6", badge:"Analytics", desc:"Data analysis, ML, BI, Python, SQL",
    skills:["Data Analysis","Python","SQL","Machine Learning","Power BI","Tableau"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/data-science-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=data+science+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/data-science-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=data+science", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=data+science+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"marketing", title:"Digital Marketing", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    color:"#ec4899", badge:"Marketing", desc:"SEO, social media, Google Ads, content",
    skills:["Digital Marketing","SEO","Google Ads","Social Media Marketing","Content Marketing","Copywriting"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/digital-marketing-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=digital+marketing+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/digital-marketing-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=digital+marketing", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=digital+marketing+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"leadgen", title:"Lead Generation & Sales", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    color:"#f59e0b", badge:"Sales", desc:"Lead gen, CRM, B2B/B2C sales, cold outreach",
    skills:["Lead Generation","Sales","CRM","Communication","Cold Calling","B2B Sales"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/sales-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=lead+generation+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/lead-generation-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=lead+generation", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=lead+generation+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"finance", title:"Finance & Accounting", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    color:"#10b981", badge:"Finance", desc:"Financial analysis, modelling, accounting, valuation",
    skills:["Financial Analysis","Excel","Accounting","Financial Modelling","Tally","GST"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/finance-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=finance+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/finance-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=finance", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=finance+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"hr", title:"Human Resources", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    color:"#06b6d4", badge:"HR", desc:"Recruitment, talent acquisition, HR operations",
    skills:["Human Resources","Recruitment","Communication","Talent Acquisition","Leadership"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/hr-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=hr+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/hr-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=human+resources", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=hr+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"design", title:"UI/UX & Graphic Design", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>`,
    color:"#f97316", badge:"Design", desc:"Figma, UI/UX, graphic design, Canva, Photoshop",
    skills:["UI/UX","Figma","Graphic Design","Canva","Adobe Photoshop","Adobe Illustrator"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/graphic-design-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=ui+ux+design+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/ui-ux-designer-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=graphic+design", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=ui+ux+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"content", title:"Content Writing & Media", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    color:"#84cc16", badge:"Content", desc:"Blog writing, copywriting, social media content, video",
    skills:["Content Writing","Copywriting","Blog Writing","Social Media Marketing","Video Editing"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/content-writing-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=content+writing+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/content-writer-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=content+writing", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=content+writer+intern", color:"#2557a7", label:"In" },
    ]
  },
  {
    id:"pm", title:"Product & Business", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    color:"#6366f1", badge:"Product", desc:"Product management, business analysis, strategy",
    skills:["Product Management","Business Analysis","Agile","Scrum","Communication"],
    platforms:[
      { name:"Internshala", url:"https://internshala.com/internships/business-analytics-internship/", color:"#0077b5", label:"IS" },
      { name:"LinkedIn",    url:"https://www.linkedin.com/jobs/search/?keywords=product+management+intern&location=India&f_E=1", color:"#0077b5", label:"in" },
      { name:"Naukri",      url:"https://www.naukri.com/product-management-internship-jobs", color:"#ff7555", label:"N" },
      { name:"Unstop",      url:"https://unstop.com/internships?searchTerm=product+management", color:"#6366f1", label:"⚡" },
      { name:"Indeed",      url:"https://in.indeed.com/jobs?q=product+management+intern", color:"#2557a7", label:"In" },
    ]
  },
];

function renderInternships() {
  const grid = document.getElementById("internshipsGrid"); if (!grid) return;

  // Determine matched domains from user skills
  const matched = S.skills.length
    ? INTERNSHIP_DOMAINS.map(d => {
        const overlap = d.skills.filter(sk => S.skills.includes(sk)).length;
        return { ...d, matchCount: overlap, matchPct: Math.round((overlap / d.skills.length) * 100) };
      }).sort((a,b) => b.matchCount - a.matchCount)
    : INTERNSHIP_DOMAINS.map(d => ({ ...d, matchCount: 0, matchPct: 0 }));

  grid.innerHTML = matched.map(d => {
    const isMatch = d.matchCount > 0;
    return `<div class="startup-card" style="position:relative;overflow:hidden">
      ${isMatch ? `<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${d.color},${d.color}88)"></div>` : ""}
      <div class="startup-header">
        <div style="display:flex;align-items:center;gap:0.75rem">
          <div class="startup-logo" style="background:${d.color}18;border:1.5px solid ${d.color}30;color:${d.color}">${d.icon}</div>
          <div>
            <div class="startup-name">${d.title}</div>
            <div class="startup-domain">${d.desc}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.3rem">
          <span style="background:${d.color}18;color:${d.color};border-radius:100px;font-size:0.66rem;font-weight:600;padding:0.15rem 0.55rem">${d.badge}</span>
          ${isMatch ? `<span style="font-size:0.82rem;font-weight:700;color:${d.color}">${d.matchPct}% match</span>` : ""}
        </div>
      </div>
      <div style="margin-bottom:0.75rem">
        <p style="font-size:0.72rem;font-weight:700;color:var(--text-muted);letter-spacing:.06em;margin-bottom:0.4rem">KEY SKILLS</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.3rem">
          ${d.skills.slice(0,4).map(sk => {
            const has = S.skills.includes(sk);
            return `<span class="badge ${has ? 'b-green' : 'b-purple'}">${sk}</span>`;
          }).join("")}
        </div>
      </div>
      <p style="font-size:0.72rem;font-weight:700;color:var(--text-muted);letter-spacing:.06em;margin-bottom:0.5rem">FIND INTERNSHIPS ON:</p>
      <div style="display:flex;flex-direction:column;gap:0.4rem">
        ${d.platforms.map(p => `
          <a href="${p.url}" target="_blank" rel="noopener"
            style="display:flex;align-items:center;gap:0.7rem;padding:0.6rem 0.85rem;border-radius:8px;border:1px solid var(--border);background:var(--bg-card-2);text-decoration:none;transition:0.18s"
            onmouseover="this.style.background='${p.color}12';this.style.borderColor='${p.color}40'"
            onmouseout="this.style.background='var(--bg-card-2)';this.style.borderColor='var(--border)'">
            <div style="width:28px;height:28px;background:${p.color};border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;color:#fff;flex-shrink:0">${p.label}</div>
            <span style="font-size:0.84rem;font-weight:500;color:var(--text-primary)">${p.name}</span>
            <span style="margin-left:auto;font-size:0.72rem;color:var(--text-muted)">${IC.ext}</span>
          </a>`).join("")}
      </div>
    </div>`;
  }).join("");
}

/* ══════════════════════════════════════════════════
   NAVIGATION HELPERS
══════════════════════════════════════════════════ */
function analyzeGap(roleId) {
  S.selectedRole = roleId;
  navigateTo("skillgap");
  setTimeout(() => {
    const sel = document.getElementById("roleSelector");
    if (sel) { sel.value = roleId; renderSkillGap(roleId); }
  }, 100);
}

function findCompanies(roleId) {
  navigateTo("companies");
  setTimeout(() => {
    const btn = document.querySelector(`#companyFilters [data-filter="${roleId}"]`);
    if (btn) filterCompanies(roleId, btn);
  }, 100);
}

/* ══════════════════════════════════════════════════
   CHAT
══════════════════════════════════════════════════ */
const CHAT_RULES = [
  { kw:["resume","upload","parse","extract"], ans:"To analyze your resume, go to **Resume Analysis** and upload your PDF. Our AI will extract your technical skills instantly and show matched roles, live job openings, and skill gaps." },
  { kw:["job","role","career","recommend","match"], ans:"Visit **Job Recommendations** to see roles ranked by your skill match percentage. Each role includes live job openings on LinkedIn, Naukri, Indeed, and Remotive." },
  { kw:["skill","gap","missing","learn","improve","course"], ans:"The **Skill Gap Analysis** tab compares your skills with any target role. For each missing skill, you'll get direct links to free YouTube tutorials, Coursera courses, and official documentation." },
  { kw:["compan","google","amazon","microsoft","flipkart","infosys"], ans:"Check **Companies Hiring** for 12 top companies including Google, Microsoft, Amazon, Flipkart, Swiggy, Zomato, Razorpay, and more — each with direct links to their careers pages." },
  { kw:["intern","internship","fresher","trainee","early"], ans:"**Internships** tab shows domain-specific internship opportunities. Click your matched domain and get redirected to Internshala, Unstop, Naukri, and LinkedIn for real internship openings tailored to your skills." },
  { kw:["salary","pay","ctc","lpa","package"], ans:"Salary ranges depend on role and location. In India: SWE ₹8–28 LPA, ML ₹10–35 LPA, PM ₹12–40 LPA. Globally: SWE $80k–160k, ML $100k–200k. Product companies pay 2–3× IT services companies for strong profiles." },
  { kw:["interview","prepare","tip","dsa","leetcode"], ans:"Interview tips: 1) Practice DSA on LeetCode daily. 2) Build 2–3 portfolio projects on GitHub. 3) Study DBMS, OS, and Networking fundamentals. 4) Use STAR method for behavioral questions. 5) Mock interviews on Pramp or Interviewing.io." },
  { kw:["linkedin","naukri","indeed","remotive","job site"], ans:"For job searching: **LinkedIn** for networking + applications, **Naukri** for India-specific roles, **Indeed** for broad search, **Unstop** for competitions + jobs. Also check **Internshala** for internships! Direct links are in every role card." },
  { kw:["hello","hi","hey","greet"], ans:"Hello! I'm **SkillBridge AI**. I can help with resume analysis, job matching, skill gaps, interview prep, and finding the right companies. What would you like to explore?" },
  { kw:["thank","thanks","great","helpful","awesome"], ans:"You're welcome! Feel free to ask me anything about your career journey anytime." },
];

function initChat() {
  document.getElementById("chatSendBtn")?.addEventListener("click", sendChat);
  document.getElementById("chatInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(); }
  });
  document.getElementById("chatInput")?.addEventListener("input", e => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  });
  document.querySelectorAll(".chip").forEach(c => {
    c.addEventListener("click", () => {
      document.getElementById("chatInput").value = c.textContent;
      sendChat();
    });
  });
}

function sendChat() {
  const inp = document.getElementById("chatInput");
  const msg = inp.value.trim(); if (!msg) return;
  inp.value = ""; inp.style.height = "auto";
  appendMsg("user", msg);
  const tid = showTyping();
  setTimeout(() => { removeTyping(tid); appendMsg("ai", genReply(msg)); }, 600 + Math.random()*600);
}

function appendMsg(role, text) {
  const msgs = document.getElementById("chatMessages");
  const initials = S.user?.name?.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) || "U";
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  if (role === "ai") {
    el.innerHTML = `<div class="msg-av ai-av">${IC.robot}</div><div><div class="msg-bubble">${text.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")}</div><div class="msg-time">${getTime()}</div></div>`;
  } else {
    el.innerHTML = `<div class="msg-av user-av">${initials}</div><div><div class="msg-bubble">${text}</div><div class="msg-time">${getTime()}</div></div>`;
  }
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById("chatMessages");
  const id = "t" + Date.now();
  const el = document.createElement("div");
  el.className = "msg ai"; el.id = id;
  el.innerHTML = `<div class="msg-av ai-av">${IC.robot}</div><div><div class="msg-bubble"><div class="typing"><div class="td"></div><div class="td"></div><div class="td"></div></div></div></div>`;
  msgs.appendChild(el); msgs.scrollTop = msgs.scrollHeight;
  return id;
}
function removeTyping(id) { document.getElementById(id)?.remove(); }

function genReply(msg) {
  const lower = msg.toLowerCase();
  for (const rule of CHAT_RULES) {
    if (rule.kw.some(k => lower.includes(k))) return rule.ans;
  }
  if (S.skills.length) {
    const best = ROLES.map(r => ({...r, pct:score(r,S.skills)})).sort((a,b)=>b.pct-a.pct)[0];
    if (lower.includes("best") || lower.includes("which") || lower.includes("what")) {
      return `Based on your ${S.skills.length} detected skills, your best match is **${best.title}** at ${best.pct}% compatibility. Check the Job Recommendations tab for live openings!`;
    }
  }
  return "Great question! I specialise in career guidance — try asking about job roles, skill gaps, interview tips, salary ranges, or which companies to apply to. I can also point you to real job listings!";
}

function getTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}

/* ══════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════ */
function showToast(msg, type = "info", ms = 3500) {
  const c = document.getElementById("toastContainer"); if (!c) return;
  const icons = {
    success:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    error:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    info:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
  };
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `${icons[type]||icons.info}<span>${msg}</span>`;
  c.appendChild(el);
  setTimeout(() => { el.style.opacity="0"; el.style.transform="translateX(100%)"; el.style.transition=".3s ease"; setTimeout(()=>el.remove(),300); }, ms);
}
