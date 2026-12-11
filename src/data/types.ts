// Domain contracts for SMKN 1 Adiwerna portal (ready to mirror Rust CMS schemas)

export interface SchoolStat {
  id: "pendidik" | "kependidikan" | "rombel" | "dudi";
  value: number;
  label: string;
  sublabel: string;
  badgeText?: string;
  variant: "solar" | "paper" | "obsidian";
}

export interface MajorCurriculumModule {
  num: string;
  title: string;
  description: string;
}

export interface MajorRosterRow {
  role: string;
  name: string;
  featured?: boolean;
}

export interface MajorItem {
  code: string;
  index: string;
  name: string;
  cluster: string;
  heroSubheadline: string;
  summary: string;
  facilities: string;
  industryPartner: string;
  learningModel: string;
  labTitle: string;
  labSubtitle: string;
  labImage: string;
  curriculumFocus: string;
  curriculumNote: string;
  competencies: string[];
  curriculumModules: MajorCurriculumModule[];
  roster: MajorRosterRow[];
  careerProspects: string[];
  tefaHighlights: string[];
}

export type AdbDivisionId = "akademik" | "kesiswaan" | "humas" | "sarpras";

export interface AdbDivision {
  id: AdbDivisionId;
  title: string;
  railSummary: string;
  showcaseTitle: string;
  showcaseDesc: string;
  showcaseImage: string;
}

export interface IndustryPartner {
  id: string;
  name: string;
  role: string;
  src: string;
  width: number;
  height: number;
}

export interface NewsArticleSpec {
  key: string;
  value: string;
  highlight?: boolean;
}

export interface NewsArticle {
  id: string;
  category:
    | "Prestasi Siswa"
    | "Kelas Industri & DUDI"
    | "Bidang Akademik"
    | "Ekstrakurikuler & Sosial"
    | "Publikasi Kampus";
  meta: string;
  dateLabel: string;
  publishedAt: string;
  author: string;
  readMinutes: number;
  views: number;
  title: string;
  excerpt: string;
  leadParagraph: string;
  body: string;
  paragraphs: string[];
  quote: {
    text: string;
    attribution: string;
  };
  subheading: string;
  closingParagraph: string;
  imageSrc: string;
  caption: string;
  relatedMajorCode?: string;
  specs: NewsArticleSpec[];
  layout: "featured" | "wide" | "square" | "dark";
}

export type EkskulCluster =
  | "Semua"
  | "Kepemimpinan"
  | "Kemanusiaan & Alam"
  | "Sains & Inovasi"
  | "Seni & Olahraga";

export interface EkskulUnit {
  num: string;
  name: string;
  cluster: Exclude<EkskulCluster, "Semua">;
  schedule: string;
  description: string;
}

export interface EkskulHighlightRow {
  key: string;
  title: string;
  description: string;
}

export interface EkskulAchievementCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  footerTag: string;
  featured?: boolean;
}

export interface BkkPipelineStep {
  num: string;
  title: string;
  description: string;
}

export interface BkkRecruitmentTrack {
  cluster: string;
  partners: string;
  roles: string;
  majors: string;
}

export interface BkkBmwPillar {
  code: "B" | "M" | "W";
  eyebrow: string;
  title: string;
  description: string;
}

export interface SchoolIdentityRow {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface SchoolAward {
  id: string;
  meta: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface StaffDirectoryGroup {
  code: string;
  title: string;
  group: "Kejuruan" | "Umum";
}

export interface AdbCalendarPeriod {
  period: string;
  title: string;
  summary: string;
}

export interface AdbUniformRule {
  day: string;
  title: string;
  note: string;
}

export interface AdbDisciplineRule {
  index: string;
  title: string;
  note: string;
}

export interface AdbAchievementHighlight {
  tag: string;
  title: string;
  note: string;
}

export interface AdbHumasMetric {
  value: string;
  label: string;
  accent?: boolean;
}

export interface AdbHumasCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  subLabel?: string;
  partnersText?: string;
  rows?: string[];
  featured?: boolean;
}

export interface AdbFacilityBlock {
  code: string;
  description: string;
}
