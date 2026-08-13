import LegalRight from '../../backend/src/models/LegalRight.model.js'
import logger from '../../backend/src/utils/logger.js'

const legalRightsData = [
  {
    slug:        'protection-from-domestic-violence',
    category:    'Domestic Violence',
    title:       'Protection from Domestic Violence',
    description: 'The Protection of Women from Domestic Violence Act, 2005 provides civil remedies to victims of domestic abuse including physical, emotional, sexual, and economic violence within domestic relationships.',
    icon:        'ShieldAlert',
    color:       '#DC2626',
    order:       1,
    rightsExplained: [
      'You have the right to reside in your shared household, even if you don\'t own or have a share in it.',
      'You can obtain a Protection Order stopping the abuser from committing any future acts of violence.',
      'You can obtain a Residence Order preventing the abuser from dispossessing or evicting you from the shared household.',
      'You are entitled to Monetary Relief covering medical expenses, loss of earnings, and maintenance.',
      'You can seek Custody Orders for your children through the court.',
      'Emergency shelter and medical facilities must be provided by shelter homes and hospitals.',
      'A Protection Officer is legally bound to assist you in filing a Domestic Incident Report (DIR).',
      'Complaints can be filed with the police, Protection Officer, or directly in a Magistrate\'s court.',
    ],
    keyFacts: [
      'Act passed in 2005; came into force in 2006',
      'Covers physical, sexual, verbal, emotional, and economic abuse',
      'Includes relationships of marriage, live-in, and family members',
      'Protection Officers are appointed by the State Government in every district',
    ],
    relatedActs: [
      'Protection of Women from Domestic Violence Act, 2005',
      'Indian Penal Code Section 498A (cruelty by husband or relatives)',
      'Code of Criminal Procedure, 1973',
    ],
    officialResources: [
      { label: 'Ministry of Women & Child Development', url: 'https://wcd.nic.in' },
      { label: 'National Commission for Women', url: 'https://ncw.nic.in' },
    ],
    faqs: [
      {
        question: 'Can a woman file a domestic violence case if she is not married to the abuser?',
        answer:   'Yes. The PWDVA 2005 covers women in domestic relationships including live-in relationships, relationships in the nature of marriage, and family members. Marriage is not a prerequisite.',
      },
      {
        question: 'How do I file a domestic violence complaint?',
        answer:   'You can approach the nearest Protection Officer, police station, or directly file a complaint before the Magistrate\'s court. Call the Women Helpline at 181 for immediate assistance.',
      },
    ],
  },
  {
    slug:        'sexual-harassment-at-workplace',
    category:    'Sexual Harassment',
    title:       'Protection from Sexual Harassment at Workplace',
    description: 'The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act) mandates safe working environments and provides a legal mechanism for women to report and seek redress for sexual harassment.',
    icon:        'Briefcase',
    color:       '#7C3AED',
    order:       2,
    rightsExplained: [
      'Every employer with 10 or more employees must establish an Internal Complaints Committee (ICC).',
      'Sexual harassment includes unwelcome physical, verbal, or non-verbal conduct of a sexual nature.',
      'You can file a complaint within 3 months of the incident (extendable by the committee).',
      'Your identity and complaint details must be kept confidential.',
      'You are entitled to interim relief including transfer or leave during the inquiry.',
      'The inquiry must be completed within 90 days.',
      'False or malicious complaints are prohibited; this protection encourages genuine reporting.',
      'The Act covers domestic workers, part-time employees, and employees of unorganised sector.',
    ],
    keyFacts: [
      'Applies to all workplaces: offices, factories, hospitals, educational institutions',
      'ICC must have a woman as presiding officer',
      'External member from NGO/women\'s rights group must be on ICC',
      'Employers can face penalties of up to ₹50,000 for non-compliance',
    ],
    relatedActs: [
      'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013',
      'Indian Penal Code Section 354A (sexual harassment)',
      'Vishakha Guidelines (Supreme Court, 1997)',
    ],
    officialResources: [
      { label: 'SHe-Box Online Complaint Portal', url: 'https://shebox.nic.in' },
      { label: 'Ministry of Women & Child Development', url: 'https://wcd.nic.in' },
    ],
    faqs: [
      {
        question: 'What if my workplace does not have an ICC?',
        answer:   'Every district has a Local Complaints Committee (LCC) headed by the District Officer. You can file your complaint with the LCC if your employer has fewer than 10 employees or if the complaint is against the employer.',
      },
    ],
  },
  {
    slug:        'dowry-prohibition-rights',
    category:    'Dowry Laws',
    title:       'Rights Under Dowry Prohibition Laws',
    description: 'The Dowry Prohibition Act, 1961 and Section 498A of the IPC protect women from demands for dowry and the harassment or cruelty associated with such demands.',
    icon:        'Gavel',
    color:       '#D97706',
    order:       3,
    rightsExplained: [
      'Giving or taking dowry is a criminal offence punishable with imprisonment of up to 5 years and a fine.',
      'Demanding dowry directly or indirectly is also a criminal offence.',
      'Any property given before, during, or after marriage is the absolute property of the woman (Stridhan).',
      'In-laws and husband can be prosecuted under Section 498A IPC for cruelty related to dowry demands.',
      'A complaint can be filed by the woman, her parents, or relatives.',
      'The police are required to register an FIR upon receiving a dowry harassment complaint.',
      'Bail in 498A cases is not automatic — the court decides based on the gravity of allegations.',
    ],
    keyFacts: [
      'Dowry Prohibition Act passed in 1961, amended in 1983 and 1986',
      '498A IPC carries punishment up to 3 years imprisonment',
      'Stridhan includes gifts, jewellery, money given at or around marriage',
      'A Dowry Prohibition Officer is appointed in every district',
    ],
    relatedActs: [
      'Dowry Prohibition Act, 1961',
      'Indian Penal Code Section 498A',
      'Indian Penal Code Section 304B (Dowry Death)',
    ],
    officialResources: [
      { label: 'National Commission for Women', url: 'https://ncw.nic.in' },
    ],
    faqs: [
      {
        question: 'Can I reclaim my Stridhan (jewellery and gifts) after separation?',
        answer:   'Yes. Stridhan is your absolute property. You can file a civil suit for recovery of Stridhan or report a criminal complaint for theft if your husband or in-laws refuse to return it.',
      },
    ],
  },
  {
    slug:        'maternity-benefit-rights',
    category:    'Workplace Rights',
    title:       'Maternity Benefits and Workplace Rights',
    description: 'The Maternity Benefit (Amendment) Act, 2017 entitles women to paid maternity leave, crèche facilities, and protections against dismissal during pregnancy and lactation.',
    icon:        'Baby',
    color:       '#059669',
    order:       4,
    rightsExplained: [
      'Women are entitled to 26 weeks of paid maternity leave for the first two children.',
      'For a third or subsequent child, the leave entitlement is 12 weeks.',
      'For adoption of a child below 3 months, the adoptive mother is entitled to 12 weeks of maternity benefit.',
      'Commissioning mothers (surrogacy) are entitled to 12 weeks of maternity benefit.',
      'Employers with 50 or more employees must provide crèche facilities.',
      'No employer can dismiss or discharge a woman during maternity leave.',
      'Work from home option can be availed after maternity leave under mutual agreement.',
      'Maternity benefit applies from the date of delivery and the entire benefit is paid by the employer.',
    ],
    keyFacts: [
      'Applies to establishments with 10 or more employees',
      'Amendment in 2017 extended leave from 12 to 26 weeks',
      'ESI (Employees State Insurance) covers maternity benefits for low-income workers',
      'Applies to organised sector employees',
    ],
    relatedActs: [
      'Maternity Benefit Act, 1961 (amended 2017)',
      'Employees State Insurance Act, 1948',
    ],
    officialResources: [
      { label: 'Ministry of Labour & Employment', url: 'https://labour.gov.in' },
    ],
    faqs: [],
  },
  {
    slug:        'equal-pay-workplace-rights',
    category:    'Workplace Rights',
    title:       'Right to Equal Pay and Non-Discrimination',
    description: 'The Equal Remuneration Act, 1976 mandates equal wages for men and women performing the same or similar work, and prohibits discrimination in recruitment, promotions, and working conditions on the basis of gender.',
    icon:        'Scale',
    color:       '#2563EB',
    order:       5,
    rightsExplained: [
      'You have the right to receive the same wages as a male colleague doing the same or similar work.',
      'Employers cannot discriminate against women in recruitment, promotions, or training opportunities.',
      'Employers are required to maintain registers showing wages paid to both men and women.',
      'You can file a complaint with the Labour Commissioner if denied equal pay.',
      'Government can appoint Inspectors to investigate complaints of unequal pay.',
    ],
    keyFacts: [
      'Equal Remuneration Act passed in 1976',
      'Applies to all establishments with 5 or more employees',
      'Penalties for violations include fines and imprisonment',
    ],
    relatedActs: [
      'Equal Remuneration Act, 1976',
      'Constitution of India, Article 39(d) (Equal pay for equal work)',
      'Industrial Disputes Act, 1947',
    ],
    officialResources: [
      { label: 'Ministry of Labour & Employment', url: 'https://labour.gov.in' },
    ],
    faqs: [],
  },
  {
    slug:        'property-inheritance-rights',
    category:    'Property Rights',
    title:       'Property and Inheritance Rights for Women',
    description: 'The Hindu Succession (Amendment) Act, 2005 granted daughters equal rights as sons in ancestral property. Women also have rights to self-acquired property, marital assets, and Stridhan.',
    icon:        'Home',
    color:       '#0891B2',
    order:       6,
    rightsExplained: [
      'Daughters have equal rights as sons in ancestral Hindu Undivided Family (HUF) property since 2005.',
      'This right applies regardless of whether the father was alive on September 9, 2005.',
      'A woman can independently own, inherit, transfer, or dispose of property acquired by her.',
      'A widow is entitled to inherit her husband\'s share of property on his death.',
      'A married woman has equal rights to matrimonial home and marital assets.',
      'Women can register property in their name; many states offer stamp duty concessions to women buyers.',
      'Under Muslim Personal Law, women inherit property, but the share is typically half that of male heirs.',
    ],
    keyFacts: [
      'Hindu Succession Act amended in 2005 to give daughters equal rights',
      'Supreme Court in Vineeta Sharma v. Rakesh Sharma (2020) upheld retroactive application',
      'Muslim women\'s inheritance governed by Muslim Personal Law (Shariat) Application Act, 1937',
    ],
    relatedActs: [
      'Hindu Succession (Amendment) Act, 2005',
      'Transfer of Property Act, 1882',
      'Muslim Personal Law (Shariat) Application Act, 1937',
      'Indian Succession Act, 1925 (for Christians, Parsis)',
    ],
    officialResources: [
      { label: 'Ministry of Law and Justice', url: 'https://lawmin.gov.in' },
    ],
    faqs: [],
  },
  {
    slug:        'right-against-cyber-crimes',
    category:    'Cyber Safety',
    title:       'Rights and Protection Against Cybercrime',
    description: 'Several provisions of the Information Technology Act, 2000 and the Indian Penal Code protect women from online harassment, cyberstalking, morphing, revenge porn, and other cyber offences.',
    icon:        'Shield',
    color:       '#7C3AED',
    order:       7,
    rightsExplained: [
      'Posting, transmitting, or publishing obscene or sexually explicit content without consent is a criminal offence under Section 67/67A of IT Act.',
      'Cyberstalking, harassment, or intimidation online is punishable under Section 354D IPC.',
      'Sharing someone\'s intimate images without consent (revenge porn) is punishable under Section 66E IT Act and Section 354C IPC (voyeurism).',
      'Sending obscene, menacing, or harassing electronic messages is an offence under Section 66A IT Act (though partially struck down, IPC provisions remain).',
      'Creating fake profiles, morphing images, or identity theft is punishable under Sections 66C & 66D IT Act.',
      'You can report cyber crimes at the National Cyber Crime Reporting Portal or call 1930.',
      'State Cyber Crime Cells handle investigations; complaints can also be filed at the nearest police station.',
    ],
    keyFacts: [
      'National Cyber Crime Reporting Portal: cybercrime.gov.in',
      'Cyber Crime Helpline: 1930',
      'Section 67B IT Act specifically penalises child pornography',
      'Penalties range from 3 to 7 years imprisonment and fines',
    ],
    relatedActs: [
      'Information Technology Act, 2000 (Sections 66C, 66D, 66E, 67, 67A)',
      'Indian Penal Code Sections 354C, 354D, 509',
    ],
    officialResources: [
      { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
    ],
    faqs: [
      {
        question: 'What should I do if my morphed photo is circulating online?',
        answer:   'Immediately preserve evidence (screenshots with URL). Report the content to the platform for removal. File a complaint on cybercrime.gov.in or at your nearest Cyber Crime Cell. Call helpline 1930 for guidance.',
      },
    ],
  },
  {
    slug:        'marriage-divorce-rights',
    category:    'Marriage & Divorce',
    title:       'Rights in Marriage and Divorce',
    description: 'Women have legal rights during marriage (maintenance, residence, protection from cruelty) and upon divorce (alimony, division of property, child custody) under personal laws and the Special Marriage Act.',
    icon:        'Heart',
    color:       '#DB2777',
    order:       8,
    rightsExplained: [
      'You are entitled to maintenance (alimony) from your husband during and after divorce under Section 125 CrPC.',
      'A wife can file for divorce on grounds of cruelty, desertion for 2+ years, adultery, or mental disorder.',
      'Under the Hindu Marriage Act, both parties can seek divorce by mutual consent after 1 year of separation.',
      'Upon divorce, you retain your Stridhan (gifts and jewellery received at marriage).',
      'Permanent alimony is granted by the court based on husband\'s income and standard of living.',
      'A mother has preferential right to custody of children below 5 years of age.',
      'Rights to matrimonial home are protected during divorce proceedings.',
    ],
    keyFacts: [
      'Section 125 CrPC applies to all women regardless of religion',
      'Muslim women\'s divorce governed by the Muslim Women (Protection of Rights on Divorce) Act, 1986',
      'Triple Talaq was criminalized by the Muslim Women (Protection of Rights on Marriage) Act, 2019',
    ],
    relatedActs: [
      'Hindu Marriage Act, 1955',
      'Special Marriage Act, 1954',
      'Muslim Women (Protection of Rights on Marriage) Act, 2019',
      'Code of Criminal Procedure, Section 125',
    ],
    officialResources: [
      { label: 'National Legal Services Authority', url: 'https://nalsa.gov.in' },
    ],
    faqs: [],
  },
  {
    slug:        'right-to-free-legal-aid',
    category:    'Legal Aid',
    title:       'Right to Free Legal Aid and Services',
    description: 'All women, regardless of income, are entitled to free legal services under the Legal Services Authorities Act, 1987. This includes legal advice, court representation, and assistance in obtaining court orders.',
    icon:        'Scale',
    color:       '#16A34A',
    order:       9,
    rightsExplained: [
      'All women are entitled to free legal services regardless of their financial status — income limits do not apply.',
      'Free legal aid includes advice, drafting of legal documents, and representation in court.',
      'You can approach the District Legal Services Authority (DLSA) in every district.',
      'State Legal Services Authorities (SLSA) operate free Lok Adalats for out-of-court settlements.',
      'The National Legal Services Authority (NALSA) oversees the network of legal aid centres across India.',
      'Permanent Lok Adalats are available for utilities like water, electricity, and telecom.',
      'Legal aid panels are available in all courts; ask the court clerk to assign you a panel lawyer.',
    ],
    keyFacts: [
      'Legal Services Authorities Act enacted in 1987',
      'NALSA operates ~13 lakh Lok Adalats annually settling millions of cases',
      'Women are a priority category under the Act along with SC/ST and differently-abled persons',
      'Toll-free NALSA helpline: 15100',
    ],
    relatedActs: [
      'Legal Services Authorities Act, 1987',
      'Constitution of India, Article 39A (Equal justice and free legal aid)',
    ],
    officialResources: [
      { label: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in' },
    ],
    faqs: [],
  },
  {
    slug:        'reproductive-health-rights',
    category:    'Reproductive Rights',
    title:       'Reproductive Health and Rights',
    description: 'The Medical Termination of Pregnancy (Amendment) Act, 2021 expands women\'s rights to safe and legal abortion, now permitting termination up to 24 weeks for special categories. Women also have rights regarding contraception and informed consent in medical procedures.',
    icon:        'HeartPulse',
    color:       '#E11D48',
    order:       10,
    rightsExplained: [
      'A woman can terminate a pregnancy up to 20 weeks with the opinion of one Registered Medical Practitioner.',
      'Up to 24 weeks is permitted for survivors of rape, minors, differently-abled women, and women whose pregnancy is a result of contraceptive failure.',
      'Beyond 24 weeks, termination may be permitted by a Medical Board for foetal abnormalities.',
      'The identity of the woman seeking abortion must remain confidential and cannot be disclosed except to authorised persons.',
      'A woman\'s consent is paramount; no abortion can be performed without her written consent.',
      'Contraceptive counselling and access are rights under the National Health Mission.',
      'Emergency contraception must be provided in government hospitals to survivors of sexual assault.',
    ],
    keyFacts: [
      'MTP Act originally enacted in 1971; amended in 2021',
      'The upper limit was extended from 20 to 24 weeks in 2021',
      'No consent of husband or partner is required for abortion',
      'Judgment in X v. Principal Secretary, Health and Family Welfare Dept (2022) extended rights to unmarried women',
    ],
    relatedActs: [
      'Medical Termination of Pregnancy (Amendment) Act, 2021',
      'Pre-Conception and Pre-Natal Diagnostic Techniques Act, 1994 (PCPNDT)',
    ],
    officialResources: [
      { label: 'Ministry of Health & Family Welfare', url: 'https://mohfw.gov.in' },
    ],
    faqs: [],
  },
]

const seedLegalRights = async () => {
  await LegalRight.deleteMany({})
  logger.info('🗑️  Cleared legal_rights collection')

  await LegalRight.insertMany(legalRightsData)
  logger.info(`✅ Seeded ${legalRightsData.length} legal rights`)
}

export default seedLegalRights
