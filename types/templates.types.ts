export interface ThemeFonts {
  primary: string;
  heading: string;
  ui: string;
  display: string;
  footer: string;
  serif: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  notFound: {
    title: string;
    subtitle: string;
    description: string;
    buttonLabel: string;
    buttonUrl: string;
  };
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  label: string;
  text: string;
  url: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterData {
  backgroundImage: string;
  description: string;
  quickLinksTitle: string;
  contactTitle: string;
  socialTitle: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface AnnouncementData {
  icon: string;
  text: string;
  linkText: string;
  textEnd: string;
  linkUrl: string;
}

export interface HeaderData {
  announcement: AnnouncementData;
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroData {
  id: string;
  titleTop: string;
  titleAccent: string;
  titleBottom: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  mobileImage: string;
  mobileImageWidth: number;
  mobileImageHeight: number;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  socialLabel: string;
  socialLinks: SocialLink[];
}

export interface RecognitionItem {
  id: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
}

export interface AboutData {
  id: string;
  admission: {
    icon: string;
    label: string;
    text: string;
    url: string;
  };
  titleTop: string;
  titleAccent: string;
  description: string;
  recognitions: {
    titleTop: string;
    titleAccent: string;
    items: RecognitionItem[];
  };
}

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CoursesData {
  id: string;
  icon: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  cardIcon: string;
  cardUrl: string;
  items: CourseItem[];
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FacultyItem {
  id: string;
  name: string;
  role: string;
  focus: string;
  image: string;
  imageAlt: string;
}

export interface FacultyData {
  id: string;
  icon: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  badgeIcon: string;
  previousLabel: string;
  nextLabel: string;
  items: FacultyItem[];
}

export interface EmployerItem {
  id: string;
  name: string;
  image: string;
  width: number;
  height: number;
}

export interface HiringData {
  id: string;
  icon: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  employers: EmployerItem[];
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
  titleAccentLead: string;
  titleAccent: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  id: string;
  icon: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface ContactFormData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    course: FormField;
    message: FormField;
  };
  courseOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface EducationTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Education: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Courses?: Variants<CoursesData>;
        Why?: Variants<WhyData>;
        Faculty?: Variants<FacultyData>;
        Hiring?: Variants<HiringData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        ContactForm?: Variants<ContactFormData>;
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
