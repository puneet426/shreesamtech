import type { IconName } from "./services";

export interface HeroStickerSpec {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  depth: number;
  positionClass: string;
  sizeClass: string;
  priority?: boolean;
}

export const HERO_STICKERS: HeroStickerSpec[] = [
  {
    id: "building",
    src: "/art/stickers/hero-building.webp",
    alt: "Isometric architectural 3D building sticker",
    width: 320,
    height: 320,
    depth: 0.72,
    positionClass: "left-3 top-3 sm:left-[4%] sm:top-[6%] lg:left-[5%] lg:top-[8%]",
    sizeClass: "w-[56px] sm:w-[88px] lg:w-[126px] -rotate-6",
    priority: true,
  },
  {
    id: "word-idea",
    src: "/art/stickers/hero-word-idea.webp",
    alt: "Hand-lettered Idea comic sticker",
    width: 320,
    height: 220,
    depth: 0.55,
    positionClass: "left-[16%] top-[4%] xl:left-[18%]",
    sizeClass: "hidden lg:block w-[108px] rotate-6",
  },
  {
    id: "coins",
    src: "/art/stickers/hero-coins.webp",
    alt: "Indian rupee coin stack sticker",
    width: 320,
    height: 320,
    depth: 0.65,
    positionClass: "right-[16%] top-[4%] xl:right-[18%]",
    sizeClass: "hidden lg:block w-[100px] -rotate-6",
  },
  {
    id: "mic",
    src: "/art/stickers/hero-mic.webp",
    alt: "Creator stage microphone and stars sticker",
    width: 320,
    height: 320,
    depth: 0.85,
    positionClass: "right-3 top-3 sm:right-[4%] sm:top-[6%] lg:right-[5%] lg:top-[8%]",
    sizeClass: "w-[56px] sm:w-[88px] lg:w-[124px] rotate-6",
    priority: true,
  },
  {
    id: "portfolio",
    src: "/art/stickers/hero-portfolio.webp",
    alt: "Laptop portfolio mockup sticker",
    width: 320,
    height: 320,
    depth: 0.62,
    positionClass: "left-3 bottom-3 md:left-[4%] md:bottom-[8%]",
    sizeClass: "hidden md:block w-[88px] lg:w-[130px] rotate-3",
  },
  {
    id: "word-prices",
    src: "/art/stickers/hero-word-prices.webp",
    alt: "Honest Prices hand-lettered badge sticker",
    width: 320,
    height: 220,
    depth: 0.48,
    positionClass: "left-[18%] bottom-[5%]",
    sizeClass: "hidden xl:block w-[114px] -rotate-3",
  },
  {
    id: "storefront",
    src: "/art/stickers/hero-storefront.webp",
    alt: "Isometric blue retail storefront sticker",
    width: 320,
    height: 320,
    depth: 0.9,
    positionClass: "right-[18%] bottom-[5%]",
    sizeClass: "hidden xl:block w-[116px] rotate-3",
  },
  {
    id: "billing",
    src: "/art/stickers/hero-billing.webp",
    alt: "GST POS billing register and rupee receipt sticker",
    width: 320,
    height: 320,
    depth: 0.78,
    positionClass: "right-3 bottom-3 md:right-[4%] md:bottom-[8%]",
    sizeClass: "hidden md:block w-[88px] lg:w-[130px] -rotate-6",
  },
];

export const CATEGORY_ICONS: Record<string, string> = {
  all: "/art/categories/cat-all.webp",
  "real-estate": "/art/categories/cat-real-estate.webp",
  "artist-booking": "/art/categories/cat-artist.webp",
  portfolio: "/art/categories/cat-portfolio.webp",
  "business-websites": "/art/categories/cat-business.webp",
  "erp-billing": "/art/categories/cat-erp.webp",
};

export const ICON_NAME_TO_CATEGORY_ART: Record<IconName, string> = {
  building: "/art/categories/cat-real-estate.webp",
  mic: "/art/categories/cat-artist.webp",
  user: "/art/categories/cat-portfolio.webp",
  briefcase: "/art/categories/cat-business.webp",
  cpu: "/art/categories/cat-erp.webp",
};

export const PACKAGE_CARD_ART: Record<string, string> = {
  // Real Estate & 3D
  "2D Website": "/art/packages/pkg-2d-website.webp",
  "2D + Hosting": "/art/packages/pkg-2d-hosting.webp",
  "2D 1-Year Plan": "/art/packages/pkg-2d-year-plan.webp",
  "3D Website": "/art/packages/pkg-3d-website.webp",
  "3D 1-Year Plan": "/art/packages/pkg-3d-year-plan.webp",
  // Artist & Creator
  "Booking Website": "/art/packages/pkg-booking-website.webp",
  "Managed Artist Website": "/art/packages/pkg-managed-artist.webp",
  // Portfolio
  "Student Portfolio": "/art/packages/pkg-student-portfolio.webp",
  "Professional Portfolio": "/art/packages/pkg-pro-portfolio.webp",
  // Business
  "2D Business Website": "/art/packages/pkg-2d-business.webp",
  "3D Business Website": "/art/packages/pkg-3d-business.webp",
  // ERP & Billing offerings
  "Custom Billing & POS Software": "/art/packages/pkg-billing-pos.webp",
  "Custom ERP Systems (any sector)": "/art/packages/pkg-custom-erp.webp",
};

export function getPackageArt(label: string, serviceSlug: string): string {
  return (
    PACKAGE_CARD_ART[label] ??
    CATEGORY_ICONS[serviceSlug] ??
    "/art/packages/pkg-2d-website.webp"
  );
}

export const WHY_CARD_ART: Record<string, string> = {
  "how-it-works": "/art/why/why-how-it-works.webp",
  pricing: "/art/why/why-pricing.webp",
  "sites-built": "/art/why/why-sites-built.webp",
  locations: "/art/why/why-locations.webp",
  "student-portfolios": "/art/why/why-student-portfolios.webp",
  "artist-sites": "/art/why/why-artist-sites.webp",
  community: "/art/why/why-community.webp",
  "3d-walkthroughs": "/art/why/why-3d-walkthroughs.webp",
};

export const EDITORIAL_BANNERS = {
  promo: "/art/banners/banner-promo.webp",
  bigPlans: "/art/banners/banner-big-plans.webp",
  streetPoster: "/art/banners/street-poster.webp",
  gradientLight: "/art/banners/gradient-light.webp",
  gradientDark: "/art/banners/gradient-dark.webp",
} as const;

/** Each service's storefront, cut from the street poster. */
export const SHOP_ART: Record<string, string> = {
  "real-estate": "/art/shops/real-estate.webp",
  "artist-booking": "/art/shops/artist-booking.webp",
  portfolio: "/art/shops/portfolio.webp",
  "business-websites": "/art/shops/business-websites.webp",
  "erp-billing": "/art/shops/erp-billing.webp",
};
