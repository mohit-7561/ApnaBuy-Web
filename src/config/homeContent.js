export const DEFAULT_HOME_CONTENT = {
  hero: {
    badge: 'Har Cheez, Apne Liye.',
    headline: 'Everyday essentials,',
    headlineHighlight: 'sorted for your home.',
    subtext:
      'Kitchen, home & everyday essentials, delivered to your door. Pay easily with UPI, GPay or PhonePe.',
    ctaPrimaryText: 'Shop now',
    ctaSecondaryText: "Today's offers",
    highlight1: 'Kitchen-tested picks',
    highlight2: 'Doorstep delivery',
    highlight3: 'Pay via UPI, GPay, PhonePe',
    images: [],
  },
  dealsBanner: {
    kicker: 'Mega savings',
    headingLine1: 'Big offers.',
    headingLine2: 'Small prices.',
    lead: 'Limited-time deals on kitchen & home essentials. Grab them before stock runs out.',
    images: [],
  },
  categorySection: {
    eyebrow: 'Browse',
    heading: 'Shop by category',
    lead: 'Handpicked categories for every room.',
  },
  productsSection: {
    eyebrow: 'Popular',
    heading: 'Fresh picks',
  },
  ctaBand: {
    heading: 'Need it for home today?',
    text: 'Browse kitchen & living essentials and pay with UPI QR.',
  },
};

export const HOME_CONTENT_SECTIONS = [
  {
    key: 'hero',
    title: 'Hero section',
    images: true,
    imageHint:
      'Leave empty to automatically show the featured product’s photos instead.',
    fields: [
      { name: 'badge', label: 'Badge text' },
      { name: 'headline', label: 'Headline (line 1)' },
      { name: 'headlineHighlight', label: 'Headline highlight (line 2)' },
      { name: 'subtext', label: 'Subtext', type: 'textarea' },
      { name: 'ctaPrimaryText', label: 'Primary button text' },
      { name: 'ctaSecondaryText', label: 'Secondary button text' },
      { name: 'highlight1', label: 'Highlight 1' },
      { name: 'highlight2', label: 'Highlight 2' },
      { name: 'highlight3', label: 'Highlight 3' },
    ],
  },
  {
    key: 'dealsBanner',
    title: 'Mega deals banner',
    images: true,
    imageHint:
      'Leave empty to automatically show the featured deal’s photos instead.',
    fields: [
      { name: 'kicker', label: 'Kicker' },
      { name: 'headingLine1', label: 'Heading (line 1)' },
      { name: 'headingLine2', label: 'Heading (line 2)' },
      { name: 'lead', label: 'Lead text', type: 'textarea' },
    ],
  },
  {
    key: 'categorySection',
    title: 'Category section',
    fields: [
      { name: 'eyebrow', label: 'Eyebrow' },
      { name: 'heading', label: 'Heading' },
      { name: 'lead', label: 'Lead text' },
    ],
  },
  {
    key: 'productsSection',
    title: 'Products section',
    fields: [
      { name: 'eyebrow', label: 'Eyebrow' },
      { name: 'heading', label: 'Heading' },
    ],
  },
  {
    key: 'ctaBand',
    title: 'Bottom CTA band',
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'text', label: 'Text' },
    ],
  },
];

export function mergeHomeContent(partial) {
  const merged = {};
  HOME_CONTENT_SECTIONS.forEach((section) => {
    merged[section.key] = {
      ...DEFAULT_HOME_CONTENT[section.key],
      ...(partial?.[section.key] || {}),
    };
  });
  return merged;
}
