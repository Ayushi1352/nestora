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
  icon?: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  value: string;
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logoText: string;
  logoSubtext: string;
  logoMark: string;
  logoMarkLight: string;
  logoMarkWidth: number;
  logoMarkHeight: number;
  contactItems: ContactItem[];
  socialLinks: SocialLink[];
  socialLabel: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  logoUrl: string;
  homeLabel: string;
  about: string;
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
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

export interface SelectOption {
  value: string;
  label: string;
}

export interface SearchField {
  id: string;
  label: string;
  icon: string;
  options: SelectOption[];
}

export interface SearchData {
  label: string;
  fields: SearchField[];
  button: string;
  resultsUrl: string;
}

export interface HeroData {
  id: string;
  badge: string;
  titleTop: string;
  titleAccent: string;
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

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  pointsLabel: string;
  points: string[];
  stats: StatItem[];
  badge: {
    value: string;
    label: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface PropertyFeature {
  id: string;
  icon: string;
  text: string;
}

export interface PropertyItem {
  id: string;
  status: string;
  statusLabel: string;
  category: string;
  city: string;
  title: string;
  location: string;
  price: string;
  priceSuffix?: string;
  features: PropertyFeature[];
  image: string;
  imageAlt: string;
}

export interface PropertiesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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

export interface ServicesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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
  width: number;
  height: number;
}

export interface GalleryData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  rating: {
    value: string;
    label: string;
  };
  ratingLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  help: {
    title: string;
    text: string;
    button: {
      text: string;
      icon: string;
      contactId: string;
    };
  };
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  title: string;
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    interest: {
      placeholder: string;
      icon: string;
      options: string[];
    };
    message: FormField;
  };
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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
