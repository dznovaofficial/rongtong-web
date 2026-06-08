// routes
import { paths } from 'src/routes/paths';

import _mock from '../_mock';

// ----------------------------------------------------------------------

export const _categories = [
  { label: 'Marketing', path: '' },
  { label: 'Community', path: '' },
  { label: 'Tutorials', path: '' },
  { label: 'Business', path: '' },
  { label: 'Management', path: '' },
];

// ----------------------------------------------------------------------

export const _tags = [
  { label: 'Marketing', path: '' },
  { label: 'Development', path: '' },
  { label: 'Banking', path: '' },
  { label: 'HR & Recruting', path: '' },
  { label: 'Design', path: '' },
  { label: 'Management', path: '' },
  { label: 'Business', path: '' },
  { label: 'Community', path: '' },
  { label: 'Tutorials', path: '' },
];

// ----------------------------------------------------------------------

export const _testimonials = [
  {
    id: _mock.id(0),
    name: 'A. Nabil',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_1.jpg',
    postDate: _mock.time(0),
    rating: 5,
    review:
      'Amazing experience! The staff were friendly, knowledgeable, and made the export process completely stress-free. Five stars!',
  },
  {
    id: _mock.id(1),
    name: 'A. Lahcene',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_2.jpg',
    postDate: _mock.time(1),
    rating: 5,
    review:
      'I was impressed by their professionalism and prompt communication. My car arrived in perfect condition and on time. Will definitely use them again.',
  },
  {
    id: _mock.id(2),
    name: 'H. Ayoub',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_3.jpg',
    postDate: _mock.time(2),
    rating: 5,
    review:
      'Great attention to detail and excellent customer support. My car arrived without a single issue. Would recommend to anyone looking for car exports.',
  },
  {
    id: _mock.id(3),
    name: 'H. Ammar',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_4.jpg',
    postDate: _mock.time(3),
    rating: 5,
    review:
      'Excellent service from start to finish! The team helped me find exactly the car I wanted and handled all the shipping logistics seamlessly. Highly recommended.',
  },
  {
    id: _mock.id(4),
    name: 'N. Redouane',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_5.jpg',
    postDate: _mock.time(4),
    rating: 5,
    review:
      'Very reliable company with excellent support. They handled all paperwork smoothly and answered my questions quickly. Highly satisfied!',
  },
  {
    id: _mock.id(5),
    name: 'K. Nabil',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_6.jpg',
    postDate: _mock.time(5),
    rating: 5,
    review:
      'I had my doubts about buying a car from China, but this company exceeded my expectations. Transparent pricing and reliable delivery. Truly trustworthy.',
  },
  {
    id: _mock.id(6),
    name: 'B. Oussama',
    country: 'Algeria',
    avatar: '/assets/images/avatar/avatar_7.jpg',
    postDate: _mock.time(6),
    rating: 5,
    review:
      'The process was smooth and professional. I received regular updates throughout shipping, and the vehicle arrived exactly as described. Outstanding service.',
  },
  {
    id: _mock.id(7),
    name: 'Leye',
    country: 'Nigeria',
    avatar: '/assets/images/avatar/avatar_8.jpg',
    postDate: _mock.time(7),
    rating: 5,
    review:
      'Fantastic experience! My vehicle arrived in perfect condition, and the team handled the export professionally with clear communication throughout.',
  },
];

// ----------------------------------------------------------------------

export const _socials = [
  {
    value: 'facebook',
    label: 'FaceBook',
    icon: 'fa6-brands:facebook',
    color: '#1877F2',
    link: paths.social.facebook,
  },
  {
    value: 'instagram',
    label: 'Instagram',
    icon: 'fa6-brands:instagram',
    color: '#E02D69',
    link: paths.social.instagram,
  },
  {
    value: 'whatsapp',
    label: 'WhatsApp',
    icon: 'fa6-brands:whatsapp',
    color: '#25d366',
    link: paths.social.whatsapp,
  },
  {
    value: 'tiktok',
    label: 'Tiktok',
    icon: 'fa6-brands:tiktok',
    color: '#FE2C55',
    link: paths.social.tiktok,
  },
];

// ----------------------------------------------------------------------

const LAT_LONG = [
  [33, 65],
  [-12.5, 18.5],
  [20.96, 26.27],
];

export const _offices = ['Jordan', 'Canada', 'Portugal'].map((office, index) => ({
  id: _mock.id(index),
  country: office,
  address: _mock.address.fullAddress(index),
  phoneNumber: _mock.phoneNumber(index),
  email: _mock.email(index),
  photo: _mock.image.travel(index + 4),
  latlng: LAT_LONG[index],
}));

// ----------------------------------------------------------------------

const BRANDS_NAME = [
  'honda',
  'nissan',
  'buick',
  'isuzu',
  'geely-galaxy',
  'zeekr',
  'avatr',
  'xpeng',
  'leapmotor',
  'aion',
  'farizon',
  'nio',
  'lixiang',
];

export const _brands = BRANDS_NAME.map((brand, index) => ({
  id: _mock.id(index),
  name: brand,
  image: `/assets/logo/${brand}.png`,
}));

export const _brandsColor = BRANDS_NAME.map((brand, index) => ({
  id: _mock.id(index),
  name: brand,
  image: `/assets/logo/${brand}_original.svg`,
}));

// ----------------------------------------------------------------------

export const _faqs = [
  'Sed augue ipsum, egestas nec, vestibulum et',
  'alesuada adipiscing, dui vestibulum suscipit nulla quis orci.',
  'Ut varius tincidunt libero',
  'In ut quam vitae odio lacinia tincidunt.',
  'Fusce vel dui Morbi nec metus.',
].map((question, index) => ({
  id: _mock.id(index),
  question,
  answer:
    'Amazing experience i love it a lot. Thanks to the team that dreams come true, great! I appreciate there attitude and approach.',
}));

export const _faqsSupport = [
  `[Covid] Seasonal Shopping Guide`,
  'I Want To Check Where My Order Is Delivered',
  '[Shipping Information] How To Contact The Shipping Unit/Look Up Shipping Information/Delivery Exchange?',
  '[Seller] Start Selling With Shopee',
  'Why Is My Account Locked/Limited?',
  'Free Shipping Code User Guide (Freeship Code)',
  'How To Buy / Order On Shopee App',
  `Why I Didn't Receive the Verification Code (OTP)?`,
  `Frequently Asked Questions About Product Reviews / Comments`,
  `How to Login Shopee Account When Forgot/Lost Password`,
].map((question, index) => ({
  id: _mock.id(index),
  question,
  answer:
    'Amazing experience i love it a lot. Thanks to the team that dreams come true, great! I appreciate there attitude and approach.',
}));
