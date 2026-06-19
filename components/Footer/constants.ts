import { IG, IN, LOCATION, MAIL, PHONE, X } from '@/public';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

export const desc =
  'Stay in the loop with the latest industry insights, success stories, and program updates. Subscribe to our newsletter today!';

export const copyright = 'Copyright © 2023 Uptick Talent All Rights Reserved';

export const privacy = '| Privacy Policy | Terms of Service';

export const Subscribe = 'SUBSCRIBE';

type Link = {
  id: number;
  label: string;
  path: string;
  icon?: StaticImport | string;
};

interface FooterLinks {
  id: number;
  title: string;
  links: Link[];
}

export const footerLinks: FooterLinks[] = [
  {
    id: 1,
    title: 'Useful Links',
    links: [
      {
        id: 1,
        label: 'Home',
        path: '/',
      },
      {
        id: 2,
        label: 'About Us',
        path: '/about',
      },
      // {
      //   id: 3,
      //   label: 'Jobs',
      //   path: '/jobs',
      // },
      {
        id: 4,
        label: 'Blogs',
        path: '/blogs',
      },
      {
        id: 5,
        label: 'Support',
        path: '/contact',
      },
    ],
  },
  {
    id: 2,
    title: 'Our Progams',
    links: [
      {
        id: 1,
        label: 'Uptick Talent Beginners',
        path: '/programs/beginners',
      },
      {
        id: 2,
        label: 'Uptick Talent Tech',
        path: '/programs/tech',
      },
      {
        id: 3,
        label: 'Uptick Ventures Lab',
        path: '/programs/business',
      },
      {
        id: 4,
        label: 'Uptick Talent Map',
        path: '/programs/map',
      },
    ],
  },
  {
    id: 3,
    title: 'Contact Us',
    links: [
      {
        id: 1,
        icon: PHONE,
        label: '+234 912 906 6776',
        path: 'tel:+2349129066776',
      },
      {
        id: 2,
        icon: MAIL,
        label: 'info@upticktalent.africa',
        path: 'mailto:info@upticktalent.africa',
      },
      {
        id: 3,
        icon: LOCATION,
        label: '114, Victoria Street, Ogudu, Kosofe, Lagos',
        path: '/contact#location',
      },
    ],
  },
];

export const socialLinks = [
  {
    id: 1,
    label: 'linkedIn',
    icon: IN,
    path: 'https://www.linkedin.com/company/uptick-talent/',
  },
  {
    id: 2,
    label: 'Instagram',
    icon: IG,
    path: 'https://www.instagram.com/upticktalent?igsh=MXNpbmI3MXFuMXJ0eg==',
  },
  {
    id: 3,
    label: 'X',
    icon: X,
    path: 'https://x.com/upticktalent?t=XmGgiJcF7DGEY-RzJ4N28Q&s=09',
  },
];
