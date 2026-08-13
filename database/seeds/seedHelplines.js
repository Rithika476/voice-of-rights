import Helpline from '../../backend/src/models/Helpline.model.js'
import logger from '../../backend/src/utils/logger.js'

const helplinesData = [
  {
    name:        'Women Helpline (All India)',
    number:      '181',
    description: 'The universal Women Helpline provides immediate assistance, information, and referral to government schemes and services for women in distress, including victims of domestic violence, sexual harassment, and trafficking. Operated by One Stop Centres.',
    category:    'Women',
    availability: '24×7',
    icon:         'Phone',
    color:        '#DC2626',
    isTollFree:   true,
    isNational:   true,
    whoCanCall:   'Any woman or girl in distress, or any person calling on behalf of a woman in distress',
    servicesCovered: [
      'Domestic violence assistance',
      'Sexual harassment and assault support',
      'Referral to One Stop Centres (Sakhi)',
      'Information on government schemes and legal rights',
      'Trafficking victim support',
      'Crisis intervention',
    ],
    order: 1,
  },
  {
    name:         'National Emergency Number',
    number:       '112',
    description:  'India\'s single emergency response number connecting callers to police, fire, and ambulance services. Available across all states and union territories through the Emergency Response Support System (ERSS). Women in danger can call 112 for immediate police response.',
    category:     'Police',
    availability: '24×7',
    icon:         'Siren',
    color:        '#1D4ED8',
    isTollFree:   true,
    isNational:   true,
    whoCanCall:   'Any person facing an emergency',
    servicesCovered: [
      'Immediate police response',
      'Ambulance dispatch',
      'Fire and rescue services',
      'GPS tracking of distress calls',
      'Video calling in supported areas',
    ],
    order: 2,
  },
  {
    name:         'Cyber Crime Helpline',
    number:       '1930',
    description:  'Dedicated helpline for reporting cybercrime complaints, especially online fraud, harassment, and cyberstalking. Managed by the Ministry of Home Affairs under the Indian Cyber Crime Coordination Centre (I4C). Report cases at cybercrime.gov.in.',
    category:     'Cyber Crime',
    availability: '24×7',
    icon:         'Monitor',
    color:        '#7C3AED',
    isTollFree:   true,
    isNational:   true,
    whoCanCall:   'Anyone who has been a victim of cybercrime or online fraud',
    servicesCovered: [
      'Online financial fraud reporting',
      'Cyberstalking and online harassment',
      'Non-consensual intimate image sharing (revenge porn)',
      'Fake profile and identity theft',
      'Child pornography reporting',
      'Phishing and social engineering fraud',
    ],
    order: 3,
  },
  {
    name:         'CHILDLINE India',
    number:       '1098',
    description:  'India\'s 24×7 emergency phone service for children in need of care and protection. Run by CHILDLINE India Foundation under the Ministry of Women & Child Development. Also assists girls below 18 who are victims of abuse, trafficking, or forced marriage.',
    category:     'Child',
    availability: '24×7',
    icon:         'Baby',
    color:        '#059669',
    isTollFree:   true,
    isNational:   true,
    whoCanCall:   'Children (below 18 years) in distress, or any adult calling on behalf of a child',
    servicesCovered: [
      'Protection from child abuse and neglect',
      'Rescue from trafficking and forced labour',
      'Assistance for runaway and homeless children',
      'Medical emergency for children',
      'Prevention of child marriage',
      'Referral to shelter homes and government services',
    ],
    order: 4,
  },
  {
    name:         'National Commission for Women (NCW) Helpline',
    number:       '7827170170',
    description:  'The NCW Helpline receives complaints of human rights violations against women and facilitates legal interventions. It connects complainants to the NCW\'s legal cell, which takes up cases with authorities and courts across India.',
    category:     'Legal Aid',
    availability: '9 AM – 5 PM (Mon–Fri)',
    icon:         'Scale',
    color:        '#CA8A04',
    isTollFree:   false,
    isNational:   true,
    officialWebsite: 'https://ncw.nic.in',
    whoCanCall:   'Women facing human rights violations, discrimination, or legal injustice',
    servicesCovered: [
      'Legal intervention for rights violations',
      'Complaints against authorities',
      'Domestic violence legal assistance',
      'Dowry harassment cases',
      'Sexual harassment at workplace',
      'Property and inheritance disputes',
    ],
    order: 5,
  },
]

const seedHelplines = async () => {
  await Helpline.deleteMany({})
  logger.info('🗑️  Cleared helplines collection')

  await Helpline.insertMany(helplinesData)
  logger.info(`✅ Seeded ${helplinesData.length} helplines`)
}

export default seedHelplines
