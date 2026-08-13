import FAQ from '../../backend/src/models/FAQ.model.js'
import logger from '../../backend/src/utils/logger.js'

const faqsData = [
  {
    question: 'How do I file a domestic violence complaint and what happens after?',
    answer: `You can file a domestic violence complaint through three channels:

1. **Protection Officer**: Visit the District Protection Officer (DPO) office in your area. The DPO is legally required to assist you in filing a Domestic Incident Report (DIR) and presenting your case before the Magistrate.

2. **Police**: File an FIR at your nearest police station under Section 498A IPC (cruelty by husband or relatives) or the PWDVA 2005. You may also request an officer to escort you to safety.

3. **Court**: Directly file an application before the Judicial Magistrate (First Class) in your area seeking Protection Order, Residence Order, or Monetary Relief.

**What happens after filing:**
- The Magistrate will hear your application within 3 working days.
- An interim Protection Order can be issued on the very first hearing.
- A full inquiry will be completed within 60 days.
- The police are duty-bound to protect you during this period.

**Immediate help:** Call **181** (Women Helpline) — they will send a Protection Officer or police to your location.`,
    category: 'Legal Rights',
    tags:      ['domestic violence', 'FIR', 'protection order', 'PWDVA'],
    order:     1,
    relatedLinks: [
      { label: 'Women Helpline 181', url: 'tel:181' },
      { label: 'National Commission for Women', url: 'https://ncw.nic.in' },
    ],
  },
  {
    question: 'What is the POSH Act and how can I report workplace sexual harassment?',
    answer: `The **POSH Act** (Sexual Harassment of Women at Workplace — Prevention, Prohibition and Redressal Act, 2013) protects all women from sexual harassment at any workplace — offices, factories, hospitals, homes (domestic workers), and informal workplaces.

**What counts as sexual harassment:**
- Unwanted physical contact or advances
- Demands or requests for sexual favours
- Sexually coloured remarks or jokes
- Showing pornography
- Any other unwelcome conduct of a sexual nature (physical, verbal, or digital)

**How to report:**
1. File a written complaint with your **Internal Complaints Committee (ICC)** within **3 months** of the incident. The time limit can be extended by the ICC on reasonable grounds.
2. If your employer has fewer than 10 employees or if the complaint is against the employer, approach the **Local Complaints Committee (LCC)** at the District level.
3. You can also file on the **SHe-Box Portal** (shebox.nic.in) for complaints against central government employees.

**Your protections:**
- Your identity is confidential throughout the inquiry.
- You can request a transfer or leave during the inquiry.
- The inquiry must be completed within **90 days**.
- Conciliation (settlement) can be facilitated at your request, but no monetary settlement can be the only remedy.

**Helpline:** Call **181** or contact your State Women's Commission for assistance.`,
    category: 'Legal Rights',
    tags:      ['POSH Act', 'workplace', 'sexual harassment', 'ICC', 'SHe-Box'],
    order:     2,
    relatedLinks: [
      { label: 'SHe-Box Complaint Portal', url: 'https://shebox.nic.in' },
    ],
  },
  {
    question: 'How do I get free legal aid if I cannot afford a lawyer?',
    answer: `All women in India are entitled to **free legal services** regardless of their income. The **Legal Services Authorities Act, 1987** guarantees this right.

**Where to go:**
1. **District Legal Services Authority (DLSA)**: Available in every district. Visit the DLSA office (usually near the district court) and apply for legal aid. A panel lawyer will be assigned within 3-5 working days.
2. **State Legal Services Authority (SLSA)**: For appeals to High Courts — approach the SLSA in your state capital.
3. **Supreme Court Legal Services Committee**: For Supreme Court matters.

**What free legal aid includes:**
- Legal advice and counselling sessions
- Drafting of legal documents, applications, and petitions
- Court representation by a qualified advocate
- Interpretation services if needed
- Assistance in out-of-court settlements through **Lok Adalats** (no court fee, awards are final)

**How to apply:**
- Fill Form I at the DLSA office — no fee, no complex documentation
- Bring ID proof (Aadhaar) and details of your legal problem
- No income proof required for women

**Helpline:** Call **15100** (NALSA toll-free helpline) for guidance.`,
    category: 'General',
    tags:      ['free legal aid', 'NALSA', 'DLSA', 'Lok Adalat', 'lawyer'],
    order:     3,
    relatedLinks: [
      { label: 'NALSA Official Website', url: 'https://nalsa.gov.in' },
    ],
  },
  {
    question: 'What are my maternity leave rights as a working woman?',
    answer: `Under the **Maternity Benefit (Amendment) Act, 2017**, all women working in establishments with **10 or more employees** are entitled to maternity leave and benefits.

**Duration of paid maternity leave:**
- **26 weeks** of fully paid maternity leave for the first and second child (12 weeks can be availed before the expected date of delivery)
- **12 weeks** for the third child onwards
- **12 weeks** for a woman who legally adopts a child below 3 months of age
- **12 weeks** for a commissioning mother (surrogacy)

**Additional rights:**
- **Crèche facility** is mandatory for employers with 50 or more employees
- **Work from home** option can be availed after maternity leave, subject to the nature of work and mutual agreement
- **No dismissal** — an employer cannot fire, discharge, or vary service conditions of a woman during maternity leave
- **Medical bonus** of ₹3,500 if the employer doesn't provide free medical care

**What to do if denied:**
- File a complaint with the Regional Labour Commissioner
- Approach the Labour Court under the Industrial Disputes Act
- Contact the Women Helpline 181 or your nearest DLSA for legal support

**Note:** Women covered under ESI (Employees' State Insurance) receive maternity benefits from the ESI Corporation, not directly from the employer.`,
    category: 'Legal Rights',
    tags:      ['maternity leave', 'maternity benefit', 'working women', 'pregnancy'],
    order:     4,
    relatedLinks: [
      { label: 'Ministry of Labour & Employment', url: 'https://labour.gov.in' },
    ],
  },
  {
    question: 'What should I do if I am being harassed online or someone has shared my intimate photos without consent?',
    answer: `Online harassment and non-consensual sharing of intimate images are **criminal offences** under Indian law. Here is what you should do immediately:

**Step 1 — Preserve evidence:**
- Take screenshots of all messages, posts, profiles, and URLs
- Save the evidence in a safe location (cloud storage, email to yourself)
- Note down dates, times, and platform names

**Step 2 — Report to the platform:**
- Use the "Report" function on WhatsApp, Facebook, Instagram, Twitter/X, YouTube
- Request removal under "non-consensual intimate content" or "harassment" policies
- Platforms are required to act within 24 hours for CSAM, and 72 hours for other illegal content

**Step 3 — File a complaint:**
- **Online**: Go to **cybercrime.gov.in** → Women/Child related Crime section
- **Phone**: Call **1930** (Cyber Crime Helpline) — available 24×7
- **In person**: Visit your nearest Cyber Crime Police Station or regular police station

**Legal provisions that protect you:**
- Section 67A IT Act: Publishing sexually explicit content — up to 7 years imprisonment
- Section 66E IT Act: Violating privacy by capturing or publishing intimate images — up to 3 years
- Section 354C IPC: Voyeurism — 1 to 3 years for first offence, up to 7 years for subsequent offences
- Section 354D IPC: Stalking — up to 3 years for first offence, up to 5 years for repeat

**Important:** Your identity will be kept strictly confidential in cybercrime cases involving sexual content.`,
    category: 'Legal Rights',
    tags:      ['cyber crime', 'online harassment', 'revenge porn', 'cyberstalking', 'intimate images'],
    order:     5,
    relatedLinks: [
      { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
      { label: 'Cyber Crime Helpline 1930', url: 'tel:1930' },
    ],
  },
]

const seedFAQs = async () => {
  await FAQ.deleteMany({})
  logger.info('🗑️  Cleared faqs collection')

  await FAQ.insertMany(faqsData)
  logger.info(`✅ Seeded ${faqsData.length} FAQs`)
}

export default seedFAQs
