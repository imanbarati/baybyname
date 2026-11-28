export type ZodiacSign =
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' | 'Leo' | 'Virgo'
  | 'Libra' | 'Scorpio' | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces'

export interface ZodiacInfo {
  sign: ZodiacSign
  glyph: string
  dates: string
  element: string
}

export const ZODIACS: ZodiacInfo[] = [
  { sign: 'Aries', glyph: '♈', dates: 'Mar 21 – Apr 19', element: 'Fire' },
  { sign: 'Taurus', glyph: '♉', dates: 'Apr 20 – May 20', element: 'Earth' },
  { sign: 'Gemini', glyph: '♊', dates: 'May 21 – Jun 20', element: 'Air' },
  { sign: 'Cancer', glyph: '♋', dates: 'Jun 21 – Jul 22', element: 'Water' },
  { sign: 'Leo', glyph: '♌', dates: 'Jul 23 – Aug 22', element: 'Fire' },
  { sign: 'Virgo', glyph: '♍', dates: 'Aug 23 – Sep 22', element: 'Earth' },
  { sign: 'Libra', glyph: '♎', dates: 'Sep 23 – Oct 22', element: 'Air' },
  { sign: 'Scorpio', glyph: '♏', dates: 'Oct 23 – Nov 21', element: 'Water' },
  { sign: 'Sagittarius', glyph: '♐', dates: 'Nov 22 – Dec 21', element: 'Fire' },
  { sign: 'Capricorn', glyph: '♑', dates: 'Dec 22 – Jan 19', element: 'Earth' },
  { sign: 'Aquarius', glyph: '♒', dates: 'Jan 20 – Feb 18', element: 'Air' },
  { sign: 'Pisces', glyph: '♓', dates: 'Feb 19 – Mar 20', element: 'Water' },
]

export interface BabyName {
  name: string
  slug: string
  region: string
  culture: string
  meaning: string
  zodiac: ZodiacSign
  gender: 'feminine' | 'masculine' | 'unisex'
}

// Curated old-world names with pre-modern cultural origins.
// Islamic / Arabic-origin names are deliberately excluded from this collection.
// Zodiac pairings are editorial associations based on each name's meaning,
// not a claim about astrology or the child's fate.
export const NAMES: BabyName[] = [
  { name: 'Iris', slug: 'iris', region: 'Aegean', culture: 'Greek', meaning: 'Rainbow; messenger of the gods', zodiac: 'Pisces', gender: 'feminine' },
  { name: 'Thalassa', slug: 'thalassa', region: 'Aegean', culture: 'Greek', meaning: 'The sea', zodiac: 'Cancer', gender: 'feminine' },
  { name: 'Orion', slug: 'orion', region: 'Aegean', culture: 'Greek', meaning: 'The hunter of the stars', zodiac: 'Sagittarius', gender: 'masculine' },
  { name: 'Athena', slug: 'athena', region: 'Aegean', culture: 'Greek', meaning: 'Wisdom and strategic war', zodiac: 'Virgo', gender: 'feminine' },
  { name: 'Livia', slug: 'livia', region: 'Rome & Iberia', culture: 'Latin', meaning: 'Olive tree; peaceful vitality', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Felix', slug: 'felix', region: 'Rome & Iberia', culture: 'Latin', meaning: 'Fortunate, fruitful', zodiac: 'Sagittarius', gender: 'masculine' },
  { name: 'Aurelia', slug: 'aurelia', region: 'Rome & Iberia', culture: 'Latin', meaning: 'Golden', zodiac: 'Leo', gender: 'feminine' },
  { name: 'Ibera', slug: 'ibera', region: 'Rome & Iberia', culture: 'Iberian', meaning: 'From the river Ebro', zodiac: 'Aquarius', gender: 'feminine' },

  { name: 'Bran', slug: 'bran', region: 'British Isles', culture: 'Welsh', meaning: 'Raven', zodiac: 'Aquarius', gender: 'masculine' },
  { name: 'Elowen', slug: 'elowen', region: 'British Isles', culture: 'Cornish', meaning: 'Elm tree', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Maeve', slug: 'maeve', region: 'British Isles', culture: 'Irish', meaning: 'She who rules; strong woman', zodiac: 'Aries', gender: 'feminine' },
  { name: 'Talen', slug: 'talen', region: 'British Isles', culture: 'Breton', meaning: 'Valley of the stream', zodiac: 'Cancer', gender: 'masculine' },
  { name: 'Astrid', slug: 'astrid', region: 'Northern Europe', culture: 'Norse', meaning: 'Beautiful; god-strength', zodiac: 'Aries', gender: 'feminine' },
  { name: 'Bjorn', slug: 'bjorn', region: 'Northern Europe', culture: 'Norse', meaning: 'Bear', zodiac: 'Capricorn', gender: 'masculine' },
  { name: 'Sigrid', slug: 'sigrid', region: 'Northern Europe', culture: 'Norse', meaning: 'Victory and strength', zodiac: 'Leo', gender: 'feminine' },
  { name: 'Freya', slug: 'freya', region: 'Northern Europe', culture: 'Norse', meaning: 'Noble lady; goddess of love', zodiac: 'Libra', gender: 'feminine' },

  { name: 'Mira', slug: 'mira', region: 'Central & Eastern Europe', culture: 'Slavic', meaning: 'Peaceful; wonderful', zodiac: 'Libra', gender: 'feminine' },
  { name: 'Bogdan', slug: 'bogdan', region: 'Central & Eastern Europe', culture: 'Slavic', meaning: 'Given by the divine', zodiac: 'Pisces', gender: 'masculine' },
  { name: 'Vesna', slug: 'vesna', region: 'Central & Eastern Europe', culture: 'Slavic', meaning: 'Spring', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Kazimir', slug: 'kazimir', region: 'Central & Eastern Europe', culture: 'Polish', meaning: 'Proclaimer of peace', zodiac: 'Aquarius', gender: 'masculine' },
  { name: 'Hattusa', slug: 'hattusa', region: 'Anatolia', culture: 'Hittite', meaning: 'The fortified city', zodiac: 'Capricorn', gender: 'unisex' },
  { name: 'Tudhaliya', slug: 'tudhaliya', region: 'Anatolia', culture: 'Hittite', meaning: 'Bearing the burden', zodiac: 'Capricorn', gender: 'masculine' },
  { name: 'Puduhepa', slug: 'puduhepa', region: 'Anatolia', culture: 'Hittite', meaning: 'Gift of the sun goddess', zodiac: 'Leo', gender: 'feminine' },
  { name: 'Midas', slug: 'midas', region: 'Anatolia', culture: 'Phrygian', meaning: 'Counsellor; golden touch', zodiac: 'Taurus', gender: 'masculine' },

  { name: 'Nefer', slug: 'nefer', region: 'Ancient Egypt', culture: 'Egyptian', meaning: 'Beautiful, good, perfect', zodiac: 'Libra', gender: 'unisex' },
  { name: 'Horus', slug: 'horus', region: 'Ancient Egypt', culture: 'Egyptian', meaning: 'The falcon; sky and kingship', zodiac: 'Aquarius', gender: 'masculine' },
  { name: 'Isis', slug: 'isis', region: 'Ancient Egypt', culture: 'Egyptian', meaning: 'The throne; devoted mother', zodiac: 'Cancer', gender: 'feminine' },
  { name: 'Nile', slug: 'nile', region: 'Ancient Egypt', culture: 'Egyptian', meaning: 'The great river', zodiac: 'Cancer', gender: 'unisex' },

  { name: 'Naomi', slug: 'naomi', region: 'Levant', culture: 'Hebrew', meaning: 'Pleasantness', zodiac: 'Libra', gender: 'feminine' },
  { name: 'Caleb', slug: 'caleb', region: 'Levant', culture: 'Hebrew', meaning: 'Wholehearted; faithful', zodiac: 'Capricorn', gender: 'masculine' },
  { name: 'Dvora', slug: 'dvora', region: 'Levant', culture: 'Hebrew', meaning: 'Bee; judge and leader', zodiac: 'Virgo', gender: 'feminine' },
  { name: 'Tanit', slug: 'tanit', region: 'Levant', culture: 'Phoenician', meaning: 'Goddess of the moon and sea', zodiac: 'Cancer', gender: 'feminine' },

  { name: 'Inanna', slug: 'inanna', region: 'Mesopotamia', culture: 'Sumerian', meaning: 'Lady of heaven', zodiac: 'Scorpio', gender: 'feminine' },
  { name: 'Enlil', slug: 'enlil', region: 'Mesopotamia', culture: 'Sumerian', meaning: 'Lord of the air', zodiac: 'Aquarius', gender: 'masculine' },
  { name: 'Nabu', slug: 'nabu', region: 'Mesopotamia', culture: 'Akkadian', meaning: 'Proclaimer; scribe of the gods', zodiac: 'Gemini', gender: 'masculine' },
  { name: 'Shamash', slug: 'shamash', region: 'Mesopotamia', culture: 'Akkadian', meaning: 'Sun; justice and light', zodiac: 'Leo', gender: 'masculine' },

  { name: 'Anahita', slug: 'anahita', region: 'Persia', culture: 'Pre-Islamic Iranian', meaning: 'Immaculate; goddess of waters', zodiac: 'Pisces', gender: 'feminine' },
  { name: 'Mithra', slug: 'mithra', region: 'Persia', culture: 'Pre-Islamic Iranian', meaning: 'Light, covenant and friendship', zodiac: 'Leo', gender: 'masculine' },
  { name: 'Cyrus', slug: 'cyrus', region: 'Persia', culture: 'Pre-Islamic Iranian', meaning: 'Sun; lordly', zodiac: 'Leo', gender: 'masculine' },
  { name: 'Fravash', slug: 'fravash', region: 'Persia', culture: 'Zoroastrian', meaning: 'Guardian spirit', zodiac: 'Aquarius', gender: 'unisex' },

  { name: 'Arya', slug: 'arya', region: 'South Asia', culture: 'Sanskrit', meaning: 'Noble', zodiac: 'Leo', gender: 'feminine' },
  { name: 'Soma', slug: 'soma', region: 'South Asia', culture: 'Sanskrit', meaning: 'Moon; sacred elixir', zodiac: 'Cancer', gender: 'masculine' },
  { name: 'Ganga', slug: 'ganga', region: 'South Asia', culture: 'Sanskrit', meaning: 'The sacred river', zodiac: 'Pisces', gender: 'feminine' },
  { name: 'Vega', slug: 'vega', region: 'South Asia', culture: 'Sanskrit', meaning: 'Bright star; hero', zodiac: 'Aquarius', gender: 'unisex' },

  { name: 'Mei', slug: 'mei', region: 'East Asia', culture: 'Chinese', meaning: 'Beautiful; plum blossom', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Jing', slug: 'jing', region: 'East Asia', culture: 'Chinese', meaning: 'Stillness; quiet water', zodiac: 'Cancer', gender: 'unisex' },
  { name: 'Sakura', slug: 'sakura', region: 'East Asia', culture: 'Japanese', meaning: 'Cherry blossom', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Haruki', slug: 'haruki', region: 'East Asia', culture: 'Japanese', meaning: 'Spring tree', zodiac: 'Taurus', gender: 'masculine' },
  { name: 'Haneul', slug: 'haneul', region: 'East Asia', culture: 'Korean', meaning: 'Sky', zodiac: 'Aquarius', gender: 'unisex' },
  { name: 'Bomi', slug: 'bomi', region: 'East Asia', culture: 'Korean', meaning: 'Spring; treasure', zodiac: 'Taurus', gender: 'feminine' },

  { name: 'Xochitl', slug: 'xochitl', region: 'Mesoamerica', culture: 'Aztec', meaning: 'Flower', zodiac: 'Taurus', gender: 'feminine' },
  { name: 'Cuauhtli', slug: 'cuauhtli', region: 'Mesoamerica', culture: 'Aztec', meaning: 'Eagle', zodiac: 'Sagittarius', gender: 'masculine' },
  { name: 'Itzamna', slug: 'itzamna', region: 'Mesoamerica', culture: 'Maya', meaning: 'Lizard house; creator god', zodiac: 'Capricorn', gender: 'masculine' },
  { name: 'Ixchel', slug: 'ixchel', region: 'Mesoamerica', culture: 'Maya', meaning: 'Rainbow lady; moon goddess', zodiac: 'Pisces', gender: 'feminine' },

  { name: 'Inti', slug: 'inti', region: 'The Andes', culture: 'Inca / Quechua', meaning: 'Sun', zodiac: 'Leo', gender: 'masculine' },
  { name: 'Pacha', slug: 'pacha', region: 'The Andes', culture: 'Quechua', meaning: 'Earth; world', zodiac: 'Taurus', gender: 'unisex' },
  { name: 'Aymara', slug: 'aymara', region: 'The Andes', culture: 'Aymara', meaning: 'The people of the highlands', zodiac: 'Capricorn', gender: 'unisex' },
  { name: 'Kuntur', slug: 'kuntur', region: 'The Andes', culture: 'Quechua', meaning: 'Condor', zodiac: 'Sagittarius', gender: 'masculine' },

  { name: 'Adaeze', slug: 'adaeze', region: 'West Africa', culture: 'Igbo', meaning: 'First daughter of the family', zodiac: 'Virgo', gender: 'feminine' },
  { name: 'Kofi', slug: 'kofi', region: 'West Africa', culture: 'Akan', meaning: 'Born on Friday', zodiac: 'Libra', gender: 'masculine' },
  { name: 'Yoruba', slug: 'yoruba', region: 'West Africa', culture: 'Yoruba', meaning: 'The Yoruba people', zodiac: 'Aquarius', gender: 'unisex' },
  { name: 'Sade', slug: 'sade', region: 'West Africa', culture: 'Yoruba', meaning: 'Honour crowns joy', zodiac: 'Leo', gender: 'feminine' },

  { name: 'Thandiwe', slug: 'thandiwe', region: 'Southern Africa', culture: 'Zulu', meaning: 'Beloved', zodiac: 'Libra', gender: 'feminine' },
  { name: 'Sipho', slug: 'sipho', region: 'Southern Africa', culture: 'Zulu', meaning: 'Gift', zodiac: 'Pisces', gender: 'masculine' },
  { name: 'Amara', slug: 'amara', region: 'Southern Africa', culture: 'Xhosa', meaning: 'Grace', zodiac: 'Virgo', gender: 'feminine' },
  { name: 'Lindiwe', slug: 'lindiwe', region: 'Southern Africa', culture: 'Zulu', meaning: 'Waited for', zodiac: 'Cancer', gender: 'feminine' },

  { name: 'Ariki', slug: 'ariki', region: 'Oceania', culture: 'Māori', meaning: 'Chief; first born', zodiac: 'Leo', gender: 'masculine' },
  { name: 'Moana', slug: 'moana', region: 'Oceania', culture: 'Māori', meaning: 'Ocean', zodiac: 'Cancer', gender: 'unisex' },
  { name: 'Kai', slug: 'kai', region: 'Oceania', culture: 'Hawaiian', meaning: 'Sea', zodiac: 'Pisces', gender: 'unisex' },
  { name: 'Lani', slug: 'lani', region: 'Oceania', culture: 'Hawaiian', meaning: 'Heaven; sky', zodiac: 'Aquarius', gender: 'feminine' },
]

export const REGIONS = [...new Set(NAMES.map((n) => n.region))].sort((a, b) => a.localeCompare(b))
export const CULTURES = [...new Set(NAMES.map((n) => n.culture))].sort((a, b) => a.localeCompare(b))
export const GENDERS = ['feminine', 'masculine', 'unisex'] as const

export function findByName(slug: string): BabyName | undefined {
  return NAMES.find((n) => n.slug === slug)
}
