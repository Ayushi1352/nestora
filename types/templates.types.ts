export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
  /** icon before the text (an icon name from components/ui/Icon.tsx) */
  icon?: string;
}

/** A phone number, e-mail, address or opening hours (shared by the contact section and the footer) */
export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  /** "\n" starts a new line (the address and hours take two lines each, so the contact grid stays aligned) */
  value: string;
  /** without a url the detail is shown as plain text (opening hours) */
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  /** the logo's word ("NESTORA") and the small spaced word under it ("REALTY") */
  logoText: string;
  logoSubtext: string;
  /** the house mark beside the words: for white backgrounds, and a white version for the dark hero and footer */
  logoMark: string;
  logoMarkLight: string;
  logoMarkWidth: number;
  logoMarkHeight: number;
  /** the business's phone, e-mail, address and hours, written once for the whole site */
  contactItems: ContactItem[];
  socialLinks: SocialLink[];
  /** label of the list of social links ("Follow Nestora") */
  socialLabel: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  /** ids of the header menu links shown in this column, in this order */
  linkIds: string[];
}

export interface FooterData {
  logoUrl: string;
  homeLabel: string;
  about: string;
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  /** which of the company contact details the footer shows, in this order (the working hours are left out) */
  contactIds: string[];
  copyrightText: string;
  /** Fills "{poweredBy}" in the copyright line as a link */
  poweredBy: Omit<LinkItem, "id">;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  button: ButtonData;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

/** A section title: the words in forest green, the highlighted words in brass italic, and any words after them */
export interface SplitTitle {
  titleTop: string;
  titleAccent: string;
  titleEnd?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SearchField {
  /** which property detail the field filters on: "city", "category" or "status" (see PropertySearch) */
  id: string;
  label: string;
  icon: string;
  options: SelectOption[];
}

export interface SearchData {
  label: string;
  /** the first option of every field is "any" (value "") */
  fields: SearchField[];
  button: string;
  /** the section the search filters and scrolls to ("#properties") */
  resultsUrl: string;
}

export interface HeroData extends SplitTitle {
  id: string;
  badge: string;
  /** "\n" starts a new line (kept from 640px up) */
  description: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  image: string;
  imageAlt: string;
  search: SearchData;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface AboutData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  pointsLabel: string;
  points: string[];
  stats: StatItem[];
  /** a single figure, so it needs no id */
  experience: Omit<StatItem, "id">;
  image: string;
  imageAlt: string;
  secondImage: string;
  secondImageAlt: string;
}

export interface PropertyFeature {
  id: string;
  icon: string;
  text: string;
}

export interface PropertyItem {
  id: string;
  /** "sale" or "rent", matches the search's status options */
  status: string;
  statusLabel: string;
  /** matches the search's type options */
  category: string;
  /** matches the search's location options */
  city: string;
  title: string;
  location: string;
  price: string;
  /** small text after the price ("/month") */
  priceSuffix?: string;
  features: PropertyFeature[];
  image: string;
  imageAlt: string;
}

export interface PropertiesData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  detailsLabel: string;
  detailsUrl: string;
  emptyText: string;
  resetLabel: string;
  items: PropertyItem[];
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ServicesData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  linkLabel: string;
  linkUrl: string;
  items: ServiceItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  /** the photo's own width and height: its box takes exactly this shape, so the photo is never cut */
  width: number;
  height: number;
}

export interface GalleryData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  items: GalleryItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  stars: number;
}

export interface TestimonialsData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  /** a single figure, so it needs no id */
  rating: Omit<StatItem, "id">;
  /** "{stars} out of 5 stars" */
  ratingLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  help: {
    title: string;
    text: string;
    /** calls the company's contact detail with this id; "{phone}" in the text is filled with its value */
    button: Omit<ButtonData, "url"> & { contactId: string };
  };
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  /** line icon on the left of the field (an icon name from components/ui/Icon.tsx) */
  icon: string;
}

export interface EnquiryFormData {
  title: string;
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    interest: FormField & { options: string[] };
    message: FormField;
  };
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  form: EnquiryFormData;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface NestoraTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    RealEstate: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Properties?: Variants<PropertiesData>;
        Services?: Variants<ServicesData>;
        Gallery?: Variants<GalleryData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
