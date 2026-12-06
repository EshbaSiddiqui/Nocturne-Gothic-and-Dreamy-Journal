# ✦ Nocturne — Personal Gothic Sanctuary & Journal Web App

> *“A secret diary discovered in an ancient gothic mansion, filled with midnight-purple pages, silver moonlight, pressed black roses, handwritten confessions, vintage stamps, and little pieces of someone’s life.”*

**Nocturne** is a local-first, aesthetic personal diary and scrapbooking web application designed with a blend of **gothic romance, dark academia, vintage scrapbooking, witchy aesthetics, and gothic coquette**.

🌐 **Live Site:** https://eshbasiddiqui.github.io/Nocturne-Gothic-and-Dreamy-Journal/

---

## 🌒 Features Implemented

### 1. 🏰 My Personal Sanctuary (Home Screen) & Multi-User Profiles
- **Gothic Header & Typography**: Personalized midnight greetings (*“Welcome back, Moonchild”*, *“Your secrets live here”*).
- **Multi-User Sanctuary Switcher**: Create and switch between separate personal diary profiles (`👑 Switch Diary`), each with its own entries, scrapbook boards, and memories.
- **Interactive Vintage Bookshelf**: Antique leather, velvet, and obsidian book spines resting on a mahogany shelf. Clicking any spine opens that entry in the editor.
- **Dynamic Moon Phase Widget**: Real-time astronomical lunar calculation showing the current phase, illumination percentage, synodic cycle day, and witchy daily writing prompts.
- **Recent Miniature Decorated Pages**: Previews recently written diary pages with their parchment backgrounds and sticker decorations.
- **Daily Inspiration, Pinned Secrets & Mini Calendar**: Gothic literary quotes, prompt generator, pinned notes, and monthly entry indicators.

---

### 2. ✒️ Interactive Diary Editor
- **Distraction-Free Gothic Canvas**: Hardcover journal page with ornate corner filigree, parchment textures, and interactive sticker overlay layer.
- **5 Page Backgrounds**: *Purple Parchment*, *Midnight Black*, *Vintage Aged Vellum*, *Starry Constellations*, and *Dark Victorian Damask*.
- **4 Typography Styles**: *Cormorant Garamond*, *Caveat*, *Antique Typewriter*, and *MedievalSharp*.
- **Rich Text Toolbar**: Bold, italic, underline, strikethrough, violet glow highlighter, headings, blockquotes, lists, text alignment, and font color picker.
- **Typewriter Mode**: Focused writing mode with mechanical typewriter key clicks and carriage return bell chime.
- **Draggable, Resizable & Rotatable Stickers**: Place stickers, wax seals, stamps, and Polaroid photos directly onto the page; drag, resize, rotate, reorder layers, duplicate, or delete.
- **Auto-Save Engine & Reflection Drawer**: Continuous silent saving with optional personal reflection prompts.

---

### 3. 💀 Expanded Sticker, Wax Seal & Envelope Collection (220+ Curiosities)
Includes both crisp vector SVGs and high-resolution PNG sticker packs, browsable via the **Editor Sticker Drawer**, **Universal Sticker & Seal Picker (`🦇 + Sticker / Seal`)**, and **Curiosities Showcase**:
- **💀 Kuromi & Sanrio (37+ Stickers)**: Custom Kuromi gothic coquette illustrations & PNGs.
- **🩸 Realistic Wax Seals**: 9 realistic 3D wax seals + embossed SVG seals (*Midnight Purple Skull*, *Blood Crimson Rose*, *Antique Silver Moon*).
- **🕸️ Gothic Charms & Journal Pack (77+ Stickers)**: Gothic charms, Nyx aesthetic pieces, vintage *Memento Mori* / *Dark Musings* labels, and 63 gothic journal PNG stickers.
- **🌙 Dreamy & Music Aesthetic (44 Stickers)**: Cigarettes After Sex, Chase Atlantic, The Neighbourhood, Joji, vinyls, Spotify bars, moons, candles, envelopes, and sparkles.
- **🥀 Dark Flora & Roses**: 10 gothic floral PNGs + SVG velvet roses & dried bouquets.
- **🦇 Moths, Bats & Cats**, **🔮 Witchcraft & Celestial**, **🎀 Coquette Ribbons & Lace**, **🏷️ Distressed Inked Stamps**, and **🎀 Purple & Black Washi Tape**.
- **✉️ Interactive Midnight Envelope**: Animated 3D envelope flap + lifting wax seal that opens a *Whispered Confession* modal.

---

### 4. ✂️ Custom Sticker Studio (Make Your Own Stickers)
Create your own stickers from any picture (`✂️ + Make Sticker` in the Diary Editor, Scrapbook, Universal Picker, or Showcase):
- **Upload Any Picture**: Supports `.png`, `.jpg`, and `.webp`.
- **Cutout Shapes**: *Original / Free* (for transparent PNGs), *Circle Badge*, *Gothic Heart*, *Cathedral Arch*, and *Rounded Stamp*.
- **Custom Borders**: *White Die-Cut*, *Violet Glow*, *Antique Gold*, *Crimson Rose*, *Velvet Black*, or *No Border*.
- **Aesthetic Filters**: *Original Colors*, *Vintage Sepia*, *Gothic Noir (B&W)*, and *Dreamy Violet Tint*.
- **Save & Reuse**: Saved locally in `localStorage` (`nocturne_custom_stickers`) under the **✨ My Custom Stickers** category for use in both the Diary Editor and Creative Scrapbook.

---

### 5. 🥀 Creative Scrapbook Mode
- **Freeform Memory Board**: Arrange photos, themed notes (*Midnight Velvet*, *Antique Sepia*, *Pure Abyss*, *Neon Noir*, *Blood Velvet*, *Dusty Lavender*), washi tape strips, stickers, realistic wax seals, and interactive envelopes.
- **4 Board Themes**: *Purple Dream*, *Gothic Garden*, *Midnight Memories*, and *Vintage Archive*.
- **Multi-Board Support**: Create, switch, save, and delete multiple scrapbook boards.

---

### 6. 🎵 Midnight Music Player & Procedural Audio
- **Floating Gothic Music Bar (`🎵` in header)**:
  - **Local Audio Upload (`📁`)**: Upload your own `.mp3` / `.wav` / `.m4a` files to loop in the background (persisted in `NocturneMusicDB` IndexedDB).
  - **Streaming Embeds (`▶`)**: Paste **YouTube** (with auto-loop), **SoundCloud**, or **Spotify** links, and minimize (`_`) to keep music playing while writing.
- **Procedural Web Audio Synthesizer (100% Offline)**: *Gentle Midnight Rain*, *Crackling Fireplace*, *Midnight Wind Chimes*, and *Typewriter Mechanical Clicks*.

---

### 7. 🌙 Calendar, Mood Aura, Dear Future Me & Privacy
- **Calendar & Mood Aura Tracker**: Monthly grid, 10 mood pills, *On This Day* memories, and searchable memory timeline.
- **Dear Future Me**: Time-capsule letters locked under violet wax until a chosen future date.
- **Secret Drawer & Passcode Lock**: PIN-protected secret drawer (Default: `1313`) and optional app passcode lock screen.
- **High-Capacity IndexedDB + JSON Backup**: Stores entries, scrapbook boards, future letters, and photos locally (`NocturneJournalDB`), with full JSON export/import.

---

## ⚠️ What Is Currently Missing / Known Limitations

1. **Cloud Sync Across Devices**: Nocturne is 100% client-side (`IndexedDB` + `localStorage`). Entries, custom stickers, and uploaded songs do not sync automatically between devices—use **Export Backup (JSON)** in Memory Archive / Settings to transfer data.
2. **Custom Stickers in JSON Export**: User-created custom stickers are stored in `localStorage` (`nocturne_custom_stickers`), separately from the `NocturneJournalDB` JSON export.
3. **Automatic Background Removal**: The Custom Sticker Studio supports shape cutouts (*Circle*, *Heart*, *Arch*, *Rounded Stamp*) and transparent PNGs, but does not include AI background removal for regular photos.
4. **Spotify Embed Restrictions**: Spotify's embedded player restricts full-track playback in browsers that are not signed into `open.spotify.com` (showing a 30s preview or "Download Spotify" prompt). For full-length background music without login, use a **YouTube/SoundCloud link** or **upload an `.mp3` file (`📁`)**.
5. **Automated Test Suite**: There is no automated unit/E2E test runner or CI test pipeline configured in the repository yet.

---

## 🚀 How to Run Locally

### Option 1: Direct Double-Click (Zero Setup)
Open `index.html` or run `start_nocturne.bat` in any modern browser.

### Option 2: Local Python Server
```bash
python server.py
```
Then open `http://localhost:8080`.

---

## 🎨 Color Palette Reference
| Shade | Hex Code | Purpose |
|---|---|---|
| Deep Midnight Black | `#0B0812` | Core backgrounds & shadow vignettes |
| Dark Plum | `#21112F` | Surface cards, parchment layers |
| Royal Gothic Purple | `#542A80` | Accent glow, buttons, spines |
| Dusty Lavender | `#A993C9` | Borders, typography secondary, moon aura |
| Pale Moonlight | `#E7DDF5` | Headings, highlights, stardust |
| Muted Pink / Crimson | `#E87CA1` / `#75173B` | Kuromi details, wax seals, stamps |
| Antique Silver | `#C5BACF` | Metal corners, keyholes, filigree |

---
*Created with love, stardust, and midnight shadows for Nocturne.*
