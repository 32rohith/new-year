export interface WishItem {
  id: string;
  label: string;
  title: string;
  detail: string;
  accent: string;
  rocketColor: string;
  rocketNose: string;
}

export interface ManifestMemory {
  id: string;
  imageUrl: string; // Put a photo in `public/` (e.g. '/photo1.jpg') or leave '' for illustrated fallback
  caption: string;
  tag: string;
  fallbackTheme: 'lantern-lake' | 'starlit-road' | 'rooftop-fireworks' | 'sunset-coast';
}

export interface SiteConfig {
  senderName: string;
  recipientName: string;
  targetYear: string;
  previousYear: string;

  heroSubtitle: string;
  heroCta: string;

  lanternTitle: string;
  lanternSubtitle: string;
  lanternCta: string;

  letterEyebrow: string;
  letterSalutation: string;
  letterParagraphs: string[];
  letterSignatureLead: string;
  letterPs: string;
  letterCta: string;
  typingSpeedMs: number; // Milliseconds per character in the typewriter note

  wishesEyebrow: string;
  wishesTitle: string;
  wishesSubtitle: string;
  wishes: [WishItem, WishItem, WishItem];
  wishesCta: string;

  toastEyebrow: string;
  toastHeadline: string;
  toastSubline: string;
  toastCta: string;

  manifestEyebrow: string;
  manifestTitle: string;
  manifestSubtitle: string;
  manifestMemories: ManifestMemory[];
  manifestCta: string;

  finaleLines: string[];
  finaleSubline: string;
  finaleClosing: string;
}

/**
 * ============================================================
 *  CENTRALIZED CONFIG — Customize everything right here!
 * ============================================================
 *  Edit names, years, messages, typing speed, and drop your
 *  photos inside `public/` (then set e.g. imageUrl: '/mem1.jpg').
 *  Leave `imageUrl` as '' to display the illustrated night-sky
 *  polaroid fallbacks.
 */
export const CONFIG: SiteConfig = {
  senderName: 'Rohith',
  recipientName: 'Hiranmayi',
  targetYear: '2027',
  previousYear: '2026',

  heroSubtitle:
    'Late 2026 saved its best surprise for the end—so before midnight hits, I put together a little corner of the sky just for you.',
  heroCta: 'Step into midnight',

  lanternTitle: 'One light for the year ahead',
  lanternSubtitle: 'A quiet sky lantern carrying everything I hope 2027 opens up for you.',
  lanternCta: 'Let it rise',

  letterEyebrow: 'A QUIET NOTE BEFORE MIDNIGHT',
  letterSalutation: 'Dearest {recipient},',
  letterParagraphs: [
    'Funny how a year can wait until the last couple of months to surprise you. Somewhere between evening check-ins, half-asleep replies, and talks that ran way past bedtime, checking in with you quietly became my favorite pause in the day.',
    "What I like most is how effortlessly real you are—no filter, no pretending, enakkum adhu dhn romba pidichirukku. You probably don't even realize how much lighter a normal day feels just because you texted.",
    "Going into 2027, I don't want to rush anything or drop some heavy speech. I just hope the year goes easier on you, brings better days than 2026 did, and trades a few more screens for real time side by side.",
  ],
  letterSignatureLead: 'Here for what comes next,',
  letterPs: 'P.S. First rule of {year}—nalla saapdu, stress kammi pannu, and laugh at my terrible jokes.',
  letterCta: 'Read my wishes',
  typingSpeedMs: 28,

  wishesEyebrow: 'THREE ROCKETS FOR THE SKY',
  wishesTitle: 'Blessed with peace and love',
  wishesSubtitle: 'Watch each rocket launch and burst open a wish for you.',
  wishes: [
    {
      id: 'peace',
      label: '01',
      title: 'Calm minds & easy mornings',
      detail:
        "Days where you don't carry everything quietly on your own, and nights where rest actually comes easily.",
      accent: '#ffd98e',
      rocketColor: '#ffd98e',
      rocketNose: '#f6a96b',
    },
    {
      id: 'wonder',
      label: '02',
      title: 'Fresh starts & loud laughs',
      detail:
        "Unplanned outings, small wins that make your eyes light up, and memories you'll still smile at months later.",
      accent: '#ff9ec7',
      rocketColor: '#ffb3c6',
      rocketNose: '#ff6f9e',
    },
    {
      id: 'love',
      label: '03',
      title: 'Warmth that feels effortless',
      detail:
        'Spaces and people where you never have to overthink a sentence, shrink yourself, or walk carefully.',
      accent: '#c2b0ff',
      rocketColor: '#c8b6ff',
      rocketNose: '#8b6eff',
    },
  ],
  wishesCta: 'Raise a glass',

  toastEyebrow: 'MIDNIGHT TOAST',
  toastHeadline: 'My first toast of {year} is to you, {recipient}.',
  toastSubline: 'For making the close of {prevYear} genuinely worth remembering. May this next round be even kinder.',
  toastCta: "What I'm manifesting",

  manifestEyebrow: "WHAT I'M MANIFESTING",
  manifestTitle: 'More of these,',
  manifestSubtitle: 'in {year}',
  manifestMemories: [
    {
      id: 'mem-1',
      imageUrl: '/one.jpeg', // e.g. '/photo1.jpg'
      caption: 'Evening breeze, calm water & nowhere to rush',
      tag: 'Memory 01',
      fallbackTheme: 'lantern-lake',
    },
    {
      id: 'mem-2',
      imageUrl: '/two.jpeg', // e.g. '/photo2.jpg'
      caption: 'Unplanned drives under a clear sky',
      tag: 'Memory 02',
      fallbackTheme: 'starlit-road',
    },
    {
      id: 'mem-3',
      imageUrl: '/three.jpeg', // e.g. '/photo3.jpg'
      caption: 'City lights, bad jokes & real laughs—off the screen',
      tag: 'Memory 03',
      fallbackTheme: 'rooftop-fireworks',
    },
  ],
  manifestCta: 'One last thought',

  finaleLines: [
    'New calendar,',
    'cleaner slate,',
    'louder laughs,',
    'fewer screens between us…',
  ],
  finaleSubline: '…some stories are better written slowly',
  finaleClosing: 'Happy New Year, {recipient} - {sender}.',
};

export function formatTemplate(template: string, config: SiteConfig): string {
  return template
    .replace(/\{sender\}/g, config.senderName)
    .replace(/\{recipient\}/g, config.recipientName)
    .replace(/\{year\}/g, config.targetYear)
    .replace(/\{prevYear\}/g, config.previousYear);
}
