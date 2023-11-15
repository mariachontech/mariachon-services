export interface DataPage {
  logoLocal: ImageLocal;
  _updatedAt: Date;
  dispo: Dispo;
  footer: Footer;
  mainImage: ImageLocal;
  region: string;
  slug: Slug;
  _rev: string;
  _type: string;
  header: Header;
  _id: string;
  city: string;
  contact: Contact;
  author: Author;
  secion1: Secion1;
  secion2: Secion2;
  _createdAt: Date;
  socialsNet: Author[];
}

export interface Author {
  name: string;
  _id: string;
  _updatedAt: Date;
  slug?: Slug;
  image?: Image;
  _createdAt: Date;
  _rev: string;
  _type: string;
  urlSocial?: string;
}

export interface Contact {
  image: Image;
  _rev: string;
  name: string;
  tel: string;
  _id: string;
  message: string;
  email: string;
  _createdAt: Date;
  _type: string;
  _updatedAt: Date;
}

export interface Dispo {
  button: string;
  mainImage: ImageLocal;
  _type: string;
}

export interface ImageLocal {
  _type: string;
  alt: string;
  asset: Author;
}

export interface Footer {
  copyright: string;
  _type: string;
}

export interface Header {
  form: Form;
  _type: string;
}

export interface Form {
  button: string;
  cover: string;
  title: string;
}

export interface Secion1 {
  _type: string;
  title: Secion1Title;
}

export interface Secion1Title {
  paragraph: Paragraph;
  title: PurpleTitle;
}

export interface Paragraph {
  textP: string;
}

export interface PurpleTitle {
  textTa: string;
}

export interface Secion2 {
  _type: string;
  title: Secion2Title;
}

export interface Secion2Title {
  paragraph: Paragraph;
  title: FluffyTitle;
}

export interface FluffyTitle {
  textTb: string;
  textTa: string;
}

export interface Slug {
  current: string;
  _type: string;
}

export interface Lead {
  _type?: string;
  _createdAt?: Date;
  _updatedAt?: Date;
  date: Date;
  _rev?: string;
  name: string;
  tel: string;
  _id?: string;
  time: string;
  region: string;
  email: string;
  city: string;
  status?: string[];
}

export interface VideoSchema {
  urlVideo: string;
}
