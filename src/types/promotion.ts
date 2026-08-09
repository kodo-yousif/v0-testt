/**
 * One promotion = one entry in a single list that feeds BOTH promo views:
 * the hero slideshow (only entries flagged `featured`) and the cards carousel
 * below it (the whole list). Both open the same `dialog`, so a promotion is
 * authored — and later fetched from the CMS — exactly once.
 */

/**
 * Detail content behind "Learn more", from either source:
 * - `body` — one rich-text HTML string, which is how the CMS stores it.
 * - `blocks` — the structured list static content JSON is authored with.
 *
 * `body` wins when both are present.
 */
export type PromoDialogData = {
  title?: string;
  image?: string;
  body?: string;
  blocks?: readonly unknown[];
};

/** Wide banner crop + copy shown only when the promotion runs in the hero. */
export type PromotionHero = {
  title: string;
  description: string;
  buttonText: string;
  image: string;
  /** Portrait crop for the hero's mobile aspect ratio. */
  mobileImage?: string;
  imageAlt: string;
};

export type Promotion = {
  /** Stable key — React key, anchor id and the CMS join key. */
  slug: string;
  /** Runs in the hero slideshow. The cards carousel always shows every entry. */
  featured: boolean;
  /** Small label above the card title ("Акция", "Промокампания"). */
  category: string;
  /** Short keyword on the card's corner ribbon ("25% voucher"). */
  ribbon: string;
  title: string;
  /** One or two lines of card copy. */
  summary: string;
  /** Card link label ("Подробнее"). */
  linkText: string;
  /** Card crop (~471/226). */
  image: string;
  mobileImage?: string;
  imageAlt: string;
  /** Required whenever `featured` is true — see `FeaturedPromotion`. */
  hero?: PromotionHero;
  dialog: PromoDialogData;
};

/** A promotion that carries everything the hero slideshow needs to render. */
export type FeaturedPromotion = Promotion & { hero: PromotionHero };
