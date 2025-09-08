export type NytArchiveResponse = {
  copyright: string;
  response: {
    meta: {
      hits: number
    };
    docs: NytArticle[];
  };
};

export type NytArticle = {
  abstract: string;
  web_url: string;
  snippet: string;
  lead_paragraph: string;
  print_section: string;
  print_page: string;
  source: string;
  multimedia: NytMultimedia[];
  headline: NytHeadline;
  keywords: NytKeyword[];
  pub_date: string;
  document_type: string;
  news_desk: string;
  section_name: string;
  subsection_name: string;
  byline: NytByline;
  type_of_material: string;
  _id: string;
  word_count: number;
  uri: string;
};

export type NytMultimedia = {
  url: string;
  format: string;
  height: number;
  width: number;
  type: string;
  subtype: string;
  caption: string;
  copyright: string;
};

export type NytHeadline = {
  main: string;
  kicker: string;
  content_kicker: string;
  print_headline: string;
  name: string;
  seo: string;
  sub: string;
}

export type NytKeyword = {
  name: string;
  value: string;
  rank: number;
  major: string;
};

export type NytByline = {
  original: string;
  person: NytPerson[];
  organization: string | null;
};

export type NytPerson = {
  firstname: string;
  middlename: string | null;
  lastname: string;
  qualifier: string | null;
  title: string | null;
  role: string;
  organization: string | null;
  rank: number | null;
};

export type Post = {
  id: string;
  title: string;
  url: string;
  source: string;
  cover: string;
  pub_date: string;
}