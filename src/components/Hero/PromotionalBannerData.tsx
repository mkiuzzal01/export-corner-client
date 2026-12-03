import React from 'react';
import {
  LocalShipping,
  CardGiftcard,
  CreditCard,
  Verified,
  Star,
  SupportAgent,
} from '@mui/icons-material';

export const PromotionalBannerData = [
  {
    icon: <LocalShipping sx={{ fontSize: 40 }} />,
    title: 'Fast Delivery',
    subtitle: 'Get your items quickly',
  },
  {
    icon: <CardGiftcard sx={{ fontSize: 40 }} />,
    title: 'Special Offers',
    subtitle: 'Check out our latest deals',
  },
  {
    icon: <CreditCard sx={{ fontSize: 40 }} />,
    title: 'Safe Payments',
    subtitle: 'Secure and simple checkout',
  },
  {
    icon: <Verified sx={{ fontSize: 40 }} />,
    title: 'Trusted Quality',
    subtitle: 'Reliable products guaranteed',
  },
  {
    icon: <Star sx={{ fontSize: 40 }} />,
    title: 'Top Picks',
    subtitle: 'Popular choices for everyone',
  },
  {
    icon: <SupportAgent sx={{ fontSize: 40 }} />,
    title: 'Customer Support',
    subtitle: 'Here to assist you anytime',
  },
];
