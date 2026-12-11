import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { inflateSync } from "node:zlib";
import {
  ADB_ACHIEVEMENT_HIGHLIGHTS,
  ADB_DISCIPLINE_RULES,
  ADB_DIVISIONS,
  ADB_ERAPOR_PORTAL,
  ADB_HUMAS_CARDS,
  ADB_HUMAS_METRICS,
  ADB_KALENDER_PENDIDIKAN,
  ADB_SARPRAS_FACILITIES,
  ADB_UNIFORM_RULES,
  BKK_BMW_PILLARS,
  BKK_HRD_CONTACT,
  BKK_PIPELINE_STEPS,
  BKK_RECRUITMENT_TRACKS,
  EKSKUL_ACHIEVEMENTS,
  EKSKUL_CLUSTERS,
  EKSKUL_DIRECTORY,
  EKSKUL_HIGHLIGHT_ROWS,
  EXTRACURRICULAR_LIST,
  FOOTER_COLUMNS,
  HEADMASTER_MESSAGE,
  INDUSTRY_PARTNERS,
  MAJORS,
  NEWS_ITEMS,
  PROFIL_JUMP_LINKS,
  SCHOOL_AWARDS,
  SCHOOL_CONTACT,
  SCHOOL_IDENTITY_ROWS,
  SCHOOL_MEDIA,
  SCHOOL_MISSIONS,
  SCHOOL_STATS,
  SCHOOL_VISION,
  STAFF_DIRECTORY,
} from "./school";
import { homeUIReducer, INITIAL_HOME_UI } from "../hooks/useHomeUI";
import { buildSchoolJsonLd } from "../lib/seo";

const PUBLIC_DIR = path.resolve(import.meta.dir, "../../public");

describe("SMK Negeri 1 Adiwerna FigCraft 1-to-1 integrity", () => {
  test("contains exact 4 verified school statistics", () => {
    expect(SCHOOL_STATS).toHaveLength(4);
    expect(SCHOOL_STATS.map((s) => s.value)).toEqual([173, 33, 72, 313]);
    expect(SCHOOL_STATS.map((s) => s.label)).toEqual([
      "Tenaga Pendidik",
      "Tenaga Kependidikan",
      "Rombel",
      "Mitra Industri",
    ]);
  });

  test("lists exact 7 authentic technical majors with FigCraft lab names", () => {
    expect(MAJORS).toHaveLength(7);
    expect(MAJORS.map((m) => m.code)).toEqual([
      "DPIB",
      "TE",
      "TK",
      "TM",
      "TPFL",
      "TO",
      "TJKT",
    ]);
    expect(MAJORS[0]?.facilities).toBe("Studio CAD & BIM Arsitektur");
    expect(MAJORS[6]?.facilities).toBe("Red Hat & Fiber Optic Lab");
  });

  test("all public campus, partner, headmaster, audio MP3, video MP4, and news assets exist on disk", () => {
    expect(existsSync(path.join(PUBLIC_DIR, "/images/adb.png"))).toBe(true);
    expect(existsSync(path.join(PUBLIC_DIR, "/images/hero-smkn1adw.jpg"))).toBe(true);
    expect(existsSync(path.join(PUBLIC_DIR, HEADMASTER_MESSAGE.photo))).toBe(true);
    expect(existsSync(path.join(PUBLIC_DIR, SCHOOL_MEDIA.marsAudioSrc))).toBe(true);
    expect(existsSync(path.join(PUBLIC_DIR, SCHOOL_MEDIA.profileVideoSrc))).toBe(true);

    expect(INDUSTRY_PARTNERS).toHaveLength(10);
    for (const partner of INDUSTRY_PARTNERS) {
      const fullPath = path.join(PUBLIC_DIR, partner.src);
      expect(existsSync(fullPath)).toBe(true);
      const buf = readFileSync(fullPath);
      expect(buf[25]).toBe(6); // PNG IHDR color type 6 = RGBA with alpha
      const idats: Buffer[] = [];
      let off = 8;
      while (off < buf.length) {
        const len = buf.readUInt32BE(off);
        const type = buf.subarray(off + 4, off + 8).toString("ascii");
        if (type === "IDAT") idats.push(buf.subarray(off + 8, off + 8 + len));
        off += 12 + len;
      }
      const firstRow = inflateSync(Buffer.concat(idats)).subarray(0, 5);
      expect(firstRow[4]).toBeLessThan(16); // Top-left corner transparent (no white sticker box)
    }

    const globalsCss = readFileSync(
      path.resolve(import.meta.dir, "../app/globals.css"),
      "utf8"
    );
    expect(globalsCss).toContain("@keyframes partner-marquee-scroll");
    expect(globalsCss).not.toContain("animation-duration: 0.01ms !important");

    const homeClient = readFileSync(
      path.resolve(import.meta.dir, "../features/home/HomeClient.tsx"),
      "utf8"
    );
    expect(homeClient).toContain("flex min-w-0 flex-col justify-between");
    for (const div of ADB_DIVISIONS) {
      expect(existsSync(path.join(PUBLIC_DIR, div.showcaseImage))).toBe(true);
    }
    expect(NEWS_ITEMS.length).toBeGreaterThanOrEqual(6);
    for (const news of NEWS_ITEMS) {
      expect(existsSync(path.join(PUBLIC_DIR, news.imageSrc))).toBe(true);
      expect(/\blsp\b/i.test(news.title)).toBe(false);
      expect(news.views).toBeGreaterThan(0);
      expect(news.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(news.quote.text.length).toBeGreaterThan(20);
      expect(news.specs).toHaveLength(3);
    }
  });

  test("Profil page data covers all 8 submenu items, 4 awards, and 9 staff directory entries", () => {
    expect(PROFIL_JUMP_LINKS).toHaveLength(8);
    expect(SCHOOL_IDENTITY_ROWS.some((r) => r.value === "20325261")).toBe(true);
    expect(SCHOOL_VISION.length).toBeGreaterThan(40);
    expect(SCHOOL_MISSIONS).toHaveLength(6);
    expect(SCHOOL_AWARDS.map((a) => a.title)).toEqual([
      "ASEAN Eco School",
      "Adiwiyata Mandiri",
      "Adiwiyata Nasional",
      "Mars SMK Nasional",
    ]);
    for (const major of MAJORS) {
      expect(existsSync(path.join(PUBLIC_DIR, major.labImage))).toBe(true);
      expect(major.curriculumModules).toHaveLength(4);
      expect(major.roster.length).toBeGreaterThanOrEqual(6);
      expect(major.careerProspects).toHaveLength(4);
      expect(major.tefaHighlights).toHaveLength(4);
    }

    const tjkt = MAJORS.find((m) => m.code === "TJKT");
    const to = MAJORS.find((m) => m.code === "TO");
    expect(tjkt?.roster.some((r) => r.name === "Euis Murniasih, S.Kom.")).toBe(true);
    expect(to?.roster.some((r) => r.name === "Rifqi Triawan, S.Pd.")).toBe(true);

    expect(STAFF_DIRECTORY).toHaveLength(9);
    expect(FOOTER_COLUMNS).toHaveLength(3);
    expect(EXTRACURRICULAR_LIST.length).toBeGreaterThanOrEqual(5);
    expect(SCHOOL_CONTACT.email).toBe("info@smkn1adiwerna.sch.id");
    expect(SCHOOL_CONTACT.mapsEmbedUrl).toContain("output=embed");
    expect(SCHOOL_CONTACT.ledgerRows).toHaveLength(4);
    expect(SCHOOL_CONTACT.topics).toHaveLength(4);
    expect(
      FOOTER_COLUMNS[2]?.links.some((l) => l.href === "/#kontak")
    ).toBe(true);
    expect(
      FOOTER_COLUMNS[1]?.links.some((l) => l.href === "/bkk/")
    ).toBe(true);
    expect(
      FOOTER_COLUMNS[2]?.links.some((l) => l.href === "/ekstrakurikuler/")
    ).toBe(true);
  });

  test("Ekstrakurikuler, BKK, and Bidang ADB page data match FigCraft structures", () => {
    expect(EKSKUL_CLUSTERS).toHaveLength(5);
    expect(EKSKUL_HIGHLIGHT_ROWS).toHaveLength(4);
    expect(EKSKUL_DIRECTORY).toHaveLength(7);
    expect(EKSKUL_ACHIEVEMENTS).toHaveLength(3);
    expect(EKSKUL_DIRECTORY.some((u) => u.name === "KIR & Robotika")).toBe(true);

    expect(BKK_PIPELINE_STEPS).toHaveLength(4);
    expect(BKK_RECRUITMENT_TRACKS).toHaveLength(4);
    expect(BKK_HRD_CONTACT.email).toBe("humascall@gmail.com");
    expect(BKK_BMW_PILLARS.map((p) => p.code)).toEqual(["B", "M", "W"]);

    expect(ADB_KALENDER_PENDIDIKAN).toHaveLength(4);
    expect(ADB_ERAPOR_PORTAL.hostLabel).toBe("eraport.smkn1adw.sch.id");
    expect(ADB_UNIFORM_RULES).toHaveLength(5);
    expect(ADB_DISCIPLINE_RULES).toHaveLength(5);
    expect(ADB_ACHIEVEMENT_HIGHLIGHTS).toHaveLength(4);
    expect(ADB_HUMAS_METRICS).toHaveLength(3);
    expect(ADB_HUMAS_CARDS).toHaveLength(3);
    expect(ADB_SARPRAS_FACILITIES).toHaveLength(6);
    expect(
      FOOTER_COLUMNS[1]?.links.some((l) => l.href.startsWith("/bidang-adb/"))
    ).toBe(true);
  });
});

describe("Home UI reducer & School JSON-LD", () => {
  test("homeUIReducer handles ADB division switching and modal dialogs cleanly", () => {
    expect(INITIAL_HOME_UI.activeAdb).toBe("humas");

    const switched = homeUIReducer(INITIAL_HOME_UI, {
      type: "SET_ADB",
      division: "akademik",
    });
    expect(switched.activeAdb).toBe("akademik");

    const openedMajor = homeUIReducer(switched, { type: "OPEN_MAJOR", code: "TJKT" });
    expect(openedMajor.selectedMajorCode).toBe("TJKT");

    const closedMajor = homeUIReducer(openedMajor, { type: "CLOSE_MAJOR" });
    expect(closedMajor.selectedMajorCode).toBeNull();

    const openedNews = homeUIReducer(closedMajor, {
      type: "OPEN_NEWS",
      id: "lks-metrology",
    });
    expect(openedNews.selectedNewsId).toBe("lks-metrology");

    const openedContact = homeUIReducer(openedNews, {
      type: "OPEN_CONTACT",
      subject: "Tracer Study & BKK",
    });
    expect(openedContact.contactOpen).toBe(true);
    expect(openedContact.contactSubject).toBe("Tracer Study & BKK");

    const closedContact = homeUIReducer(openedContact, { type: "CLOSE_CONTACT" });
    expect(closedContact.contactOpen).toBe(false);
  });

  test("buildSchoolJsonLd emits valid EducationalOrganization schema", () => {
    const ld = buildSchoolJsonLd();
    expect(ld["@type"]).toBe("EducationalOrganization");
    expect(ld.name).toBe("SMK Negeri 1 Adiwerna");
    expect(ld.inLanguage).toBe("id-ID");
  });
});
