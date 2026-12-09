// ─────────────────────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change anything on the invitation.
//  Every name, date, venue and message on the site comes from here.
//  Hindi text is optional everywhere: leave a Hindi field as "" to hide it.
//  Items marked  ⟵ ADD  are details still needed from the family.
// ─────────────────────────────────────────────────────────────────────────────

export interface Person {
  name: string;
  hindi: string;
  /** "S/o" or "D/o" line, shown on the family cards */
  parentsEn: string;
  parentsHi: string;
  relationEn: string; // e.g. "Daughter of"
  relationHi: string; // e.g. "की सुपुत्री"
}

export interface WeddingEvent {
  id: string;
  hindiName: string;
  name: string;
  /** Shown as written. Tip: use ordinary digits in Hindi dates (29 जनवरी 2027) –
   *  the Devanagari digit ९ can be mistaken for ६ at small sizes. */
  weekdayEn: string;
  weekdayHi: string;
  dateEn: string;
  dateHi: string;
  /** ISO calendar date (YYYY-MM-DD) – used for countdown + calendar files */
  isoDate: string;
  /** 24-hour time in IST, e.g. "11:00". Leave "" until the time is fixed.   ⟵ ADD */
  time: string;
  /** Text shown for the time, e.g. "11:00 AM onwards". Leave "" to hide.     ⟵ ADD */
  timeLabel: string;
  venueEn: string;
  venueHi: string;
  /** Full address line (leave "" to hide) */
  address: string;
  /** Link opened by the "Open in Maps" button (leave "" to hide) */
  mapUrl: string;
  noteEn: string;
  noteHi: string;
}

export const wedding = {
  siteTitle: "Seema & Naval — Wedding Invitation",
  invocation: "॥ श्री गणेशाय नमः ॥",

  bride: {
    name: "Seema",
    hindi: "सीमा",
    parentsEn: "Mr. Ashok Kr. Mahato & Mrs. Geeta Mahato",
    parentsHi: "श्री अशोक कुमार महतो एवं श्रीमती गीता महतो",
    relationEn: "Daughter of",
    relationHi: "की सुपुत्री",
  } satisfies Person,

  groom: {
    name: "Naval",
    hindi: "नवल",
    parentsEn: "Mr. Paresh Mahato & Mrs. Indu Mahato",
    parentsHi: "श्री परेश महतो एवं श्रीमती इंदु महतो",
    relationEn: "Son of",
    relationHi: "के सुपुत्र",
  } satisfies Person,

  /** Family name shown in the footer */
  familyEn: "The Mahato Families",
  familyHi: "महतो परिवार",

  /** Short line used on the hero */
  heroPlaceEn: "Jamshedpur",
  heroPlaceHi: "जमशेदपुर",

  // ── Invitation message ───────────────────────────────────────────────────
  messageHi:
    "स्नेह और आशीर्वाद के साथ दो परिवार एक नए बंधन का उत्सव मनाने जा रहे हैं। इस मंगल अवसर पर आपकी गरिमामयी उपस्थिति हमारे लिए सौभाग्य की बात होगी।",
  messageEn:
    "With the blessings of our elders and the love of family and friends, two families come together to celebrate a new beginning. Your presence on this auspicious occasion would make our joy complete.",

  // ── Events (the countdown runs to the one with id "wedding") ─────────────
  events: [
    {
      id: "haldi",
      hindiName: "हल्दी",
      name: "Haldi",
      weekdayEn: "Friday",
      weekdayHi: "शुक्रवार",
      dateEn: "29 January 2027",
      dateHi: "29 जनवरी 2027",
      isoDate: "2027-01-29",
      time: "",
      timeLabel: "",
      venueEn: "At our residence",
      venueHi: "हमारे निवास पर",
      address: "", // ⟵ ADD residence address if you want it shown
      mapUrl: "", // ⟵ ADD a Google Maps link to the residence if you want a map button
      noteEn: "A morning of turmeric, laughter and blessings with family.",
      noteHi: "परिवार के संग हल्दी, हँसी और आशीर्वाद का उत्सव।",
    },
    {
      id: "wedding",
      hindiName: "शुभ विवाह",
      name: "Wedding",
      weekdayEn: "Sunday",
      weekdayHi: "रविवार",
      dateEn: "31 January 2027",
      dateHi: "31 जनवरी 2027",
      isoDate: "2027-01-31",
      time: "", // ⟵ ADD e.g. "19:00"
      timeLabel: "", // ⟵ ADD e.g. "7:00 PM onwards"
      venueEn: "The Bengal Club",
      venueHi: "द बंगाल क्लब",
      address: "Sakchi, Jamshedpur, Jharkhand",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=The+Bengal+Club+Sakchi+Jamshedpur",
      noteEn: "The wedding ceremony, followed by celebrations and dinner.",
      noteHi: "विवाह समारोह एवं उसके पश्चात स्नेह भोज।",
    },
  ] satisfies WeddingEvent[],

  // ── Venue (map section) ──────────────────────────────────────────────────
  venue: {
    name: "The Bengal Club",
    hindi: "द बंगाल क्लब",
    address: "Sakchi, Jamshedpur, Jharkhand",
    addressHi: "साक्ची, जमशेदपुर, झारखंड",
    embedUrl:
      "https://www.google.com/maps?q=The+Bengal+Club+Sakchi+Jamshedpur&output=embed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Bengal+Club+Sakchi+Jamshedpur",
    appleMapsUrl: "https://maps.apple.com/?q=The+Bengal+Club+Sakchi+Jamshedpur",
  },

  // ── RSVP ─────────────────────────────────────────────────────────────────
  rsvp: {
    /** WhatsApp number with country code, digits only, e.g. "919876543210".
     *  If left empty the guest chooses who to send it to.                    ⟵ ADD */
    whatsapp: "",
    /** Optional email for an alternative "send by email" button.              ⟵ ADD */
    email: "",
    /** Shown above the form, e.g. "Kindly respond by 15 January 2027". "" hides it. */
    deadlineEn: "",
    deadlineHi: "",
  },

  // ── Contacts (leave [] to hide the section) ⟵ ADD ────────────────────────
  contacts: [] as { name: string; role: string; phone: string }[],

  music: {
    /** Background song. Replace public/assets/music.mp3 to change it (keep the file name). */
    file: "assets/music.mp3",
    volume: 0.35,
  },
};

export const weddingEvent = wedding.events.find((e) => e.id === "wedding")!;

/** Moment the countdown runs to, pinned to Indian Standard Time (UTC+05:30). */
export function eventTimestamp(ev: WeddingEvent): number {
  const time = ev.time || "00:00";
  return new Date(`${ev.isoDate}T${time}:00+05:30`).getTime();
}
