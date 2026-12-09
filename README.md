# Seema & Naval — Wedding Invitation

A single-page, mobile-first digital invitation (Hindi + English) with a live countdown,
event details, venue map, RSVP and background music.

**Wedding:** Sunday, 31 January 2027 · The Bengal Club, Sakchi, Jamshedpur
**Haldi:** Friday, 29 January 2027 · At the family residence

Design: ivory, champagne gold and muted beige · Cormorant Garamond + Jost (Tiro Devanagari / Hind for Hindi) ·
fine-line arches, lotus motifs and delicate gold borders.

---

## 1. Run it on your computer (VS Code)

1. Install **Node.js 20+** from <https://nodejs.org>.
2. Open this folder in VS Code (`File → Open Folder`), then open the terminal (`Ctrl + ` `).
3. Run:

   ```bash
   npm install      # once
   npm run dev      # opens the site at http://localhost:3000
   ```

Edits show up instantly in the browser.

## 2. Change the content — edit ONE file

Everything on the page comes from **`src/data/wedding.ts`**:

| To change… | Edit… |
| --- | --- |
| Names, parents, Hindi spellings | `bride`, `groom` |
| Invitation message | `messageHi`, `messageEn` |
| Dates, times, venues, notes | `events[]` (the countdown runs to the event with `id: "wedding"`) |
| Map + directions | `venue` |
| RSVP WhatsApp number / email | `rsvp` |
| Contact people | `contacts` |

**Times:** fill `time` (24-hour, IST, e.g. `"19:00"`) and `timeLabel` (e.g. `"7:00 PM onwards"`).
The countdown and the calendar buttons then use the exact time. Until then they use the whole day.

**Music:** replace `public/assets/music.mp3` with your own track (keep the file name).


**Link-preview image** (what WhatsApp shows when you share the link): replace `public/assets/og_preview.jpg`
(1200 × 630).

## 3. Writing Hindi

- **Windows:** Settings → Time & language → Language → add *Hindi*; switch with `Win + Space`.
- **Phone:** use Gboard and add *Hindi (transliteration)* – type `shubh vivah`, get `शुभ विवाह`.
- **Anywhere:** <https://www.google.com/inputtools/try/> converts English letters to Hindi; paste into the file.
- Save the file as **UTF-8** (VS Code does this by default).
- Don't letter-space Hindi text (it breaks the joined letters), and use ordinary digits in dates
  (`29 जनवरी 2027`) – the Devanagari ९ can be mistaken for ६.

## 4. Put it online (free, GitHub Pages)

1. Create a GitHub repository and push this folder to the `main` branch.
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site to
   `https://<your-username>.github.io/<repo-name>/`. Share that link on WhatsApp.

## Notes

- The RSVP opens a pre-filled WhatsApp (or email) message for the guest to send. Nothing is stored on a server,
  so there is no database to set up or pay for.
- Music starts after a guest's first tap (browsers block autoplay) and can be switched off with the button in the corner.
