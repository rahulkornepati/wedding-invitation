// Content for the "Our Story" section. Edit freely: the layout adapts to any length.
//
// The text is a general reflection on faith, love and new beginnings. It
// deliberately mentions no meeting, proposal, dates or places, so the couple
// can add their own memories here.

export const STORY = {
  title: 'Our Story',
  subtitle: 'Two Hearts, One Beautiful Journey',

  lead: 'Every love story is beautiful, but the most precious are those written by the hand of God.',

  paragraphs: [
    'Sowmya and Prabhu Prudhvi Raj come from two families, two homes and two paths that, by His grace, have found their way to one another. What began as two separate lives is now becoming one shared journey, held together by love, trust and a deep respect for each other.',
    'In each other they have found understanding in quiet moments, encouragement in every new step, and a companion with whom to share both laughter and prayer. They believe that a marriage built on faith is a marriage that endures, and they enter this sacred covenant with hearts full of hope.',
    'As they begin this beautiful new chapter, they give thanks to God for His faithfulness, and to their families, whose love, prayers and blessings have guided them every step of the way. Nothing would make their joy more complete than celebrating this day with the family and friends they hold dear.',
  ],

  verse: {
    text: 'A threefold cord is not quickly broken.',
    cite: 'Ecclesiastes 4:12',
  },
};

// Portraits live in /public/images. To use real photographs, drop the files in
// public/images/ and change `src` below (e.g. 'images/bride.jpg'). A 4:5
// portrait (for example 800 × 1000 px, under ~250 KB) fits the frame best.
export const PORTRAITS = [
  {
    key: 'bride',
    role: 'The Bride',
    name: 'Kornepati Sowmya',
    src: 'images/bride.svg',
    alt: 'Illustrated portrait of the bride, Kornepati Sowmya, in a white gown and veil holding a bouquet',
  },
  {
    key: 'groom',
    role: 'The Groom',
    name: 'Makke Prabhu Prudhvi Raj',
    src: 'images/groom.svg',
    alt: 'Illustrated portrait of the groom, Makke Prabhu Prudhvi Raj, in a dark suit with a burgundy tie and boutonnière',
  },
];
