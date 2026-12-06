import { z } from "zod";
import { ReviewStatusSchema, VarietySchema } from "./schema";
import type { ZoneId } from "./map/arabWorld";

const arabic = z.string().regex(/[؀-ۿ]/, "must contain Arabic script");

/** One zone of the story map: a place, how people there say "How are you?", and one custom. */
export const RegionSchema = z.object({
  id: z.enum(["oman", "gulf", "levant", "egypt", "maghreb"]),
  nameAr: arabic,
  nameEn: z.string().min(1),
  cityAr: arabic,
  cityEn: z.string().min(1),
  greeting: z.object({ ar: arabic, translit: z.string().min(1), variety: VarietySchema, label: z.string().min(1) }),
  note: z.object({ ar: arabic, en: z.string().min(1) }),
  tone: z.enum(["ink", "sky", "sage", "clay", "gold"]),
  reviewStatus: ReviewStatusSchema,
});
export type Region = z.infer<typeof RegionSchema> & { id: ZoneId };

const R = "needs-native-review" as const;

/** Oman first: it is the featured zone and the one the map opens on. */
export const REGIONS: readonly Region[] = [
  {
    id: "oman",
    nameAr: "عُمان",
    nameEn: "Oman",
    cityAr: "مسقط",
    cityEn: "Muscat",
    greeting: { ar: "شْحَالَك؟", translit: "shḥālak?", variety: "gulf", label: "Omani Arabic" },
    note: {
      ar: "في المجلس تُصبّ القهوة في فناجين صغيرة. هُزّ الفنجان حين تكتفي.",
      en: "In the majlis, coffee comes in small cups. Give yours a little shake when you have had enough.",
    },
    tone: "ink",
    reviewStatus: R,
  },
  {
    id: "gulf",
    nameAr: "الخليج",
    nameEn: "The Gulf",
    cityAr: "الدوحة",
    cityEn: "Doha",
    greeting: { ar: "شْلُونَك؟", translit: "shlōnak?", variety: "gulf", label: "Gulf Arabic" },
    note: {
      ar: "ليس الجميع يصافح. اليد على القلب تحيّة دافئة ومحترمة.",
      en: "Not everyone shakes hands. A hand on your heart is a warm, respectful hello.",
    },
    tone: "sky",
    reviewStatus: R,
  },
  {
    id: "levant",
    nameAr: "الشام",
    nameEn: "The Levant",
    cityAr: "بيروت",
    cityEn: "Beirut",
    greeting: { ar: "كِيفَك؟", translit: "kīfak?", variety: "levantine", label: "Levantine Arabic" },
    note: {
      ar: "«تفضّل» كلمة تفتح كل باب، وسيُعرض عليك الطعام أكثر من مرة.",
      en: "«Tfaḍḍal» opens every door. Expect to be offered food more than once before you say yes.",
    },
    tone: "sage",
    reviewStatus: R,
  },
  {
    id: "egypt",
    nameAr: "مصر",
    nameEn: "Egypt",
    cityAr: "القاهرة",
    cityEn: "Cairo",
    greeting: { ar: "إِزَّيَّك؟", translit: "izzayyak?", variety: "egyptian", label: "Egyptian Arabic" },
    note: {
      ar: "اسأل «إزيّك؟» وستسمع غالبًا «الحمد لله»، مهما كان اليوم.",
      en: "Ask «izzayyak?» and you will often hear «al-ḥamdu lillāh», thank God, whatever the day has been.",
    },
    tone: "clay",
    reviewStatus: R,
  },
  {
    id: "maghreb",
    nameAr: "المغرب العربي",
    nameEn: "The Maghreb",
    cityAr: "فاس",
    cityEn: "Fez",
    greeting: { ar: "لَابَاس عْلِيك؟", translit: "lābās ʿlīk?", variety: "maghrebi", label: "Maghrebi Arabic" },
    note: {
      ar: "يُصبّ الشاي بالنعناع من علوّ لتعلوه الرغوة، والتحيّة تأخذ وقتها.",
      en: "Mint tea is poured from high up to raise a foam, and greetings take their time.",
    },
    tone: "gold",
    reviewStatus: R,
  },
];
