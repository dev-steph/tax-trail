# Tax Trail — Journey Across Zambia

A **ZRA (Zambia Revenue Authority) civic education game** that uses gamification and story-driven decision-making to show how individual tax choices shape public services and national development.

Travel from **Livingstone to Chipata**, build your career across Zambia, and watch the map, cityscapes, and public infrastructure respond in real time to the **National Fund**.

---

## Features

- **20 Playable Roles across 6 Sectors**
  - **Agriculture & Food:** Farmer, Fisherman
  - **Business & Trade:** Entrepreneur, Shopkeeper, Real Estate Agent, Fashion Designer
  - **Health & Science:** Doctor, Nurse, Pharmacist
  - **Public & Civil Service:** Police Officer, Journalist, Pilot
  - **Professions & Trades:** Worker, Electrical Engineer, Architect, Software Developer, Electrician, Lawyer
  - **Creative & Tourism:** Artist, Tour Guide
- **7 Zambian Cities & 56 Events**
  - Journey across **Livingstone → Kafue → Lusaka → Kabwe → Ndola → Kitwe → Chipata** (8 events per city).
- **Dynamic World & National Fund**
  - Tax compliance raises the **National Fund** and funds public services (**Roads, Health, Schools, Police, Water, Housing**).
  - Both the interactive **Zambia Map** (`map.js`) and the scrolling pixel **World Renderer** (`world.js`) dynamically shift through four states based on the National Fund: `THRIVING`, `STABLE`, `STRUGGLING`, and `FAILING`.
- **RPG & Civic Progression**
  - Manage **Kwacha**, **Wellbeing**, **Tax Debt**, **Level**, and **role-specific resources**, unlock **11 achievement badges**, and hear synthesized **Web Audio API** sound effects (`sound.js`).
- **Save System & Leaderboard (Optional Backend)**
  - Register or log in via PHP/MySQL (`api.php` + `db.js`) to persist player state, log choices/transactions, and compete on the **Top Citizens** leaderboard—or click **Play Without Saving** to play purely in the browser.

---

## Project Structure

| File | Description |
| :--- | :--- |
| `index.html` | Main HTML layout (Title, Login, Role Setup, Map, Game HUD, and Ending screens) |
| `style.css` | Styling, layout, responsive drawers, and retro/civic UI theme |
| `game.js` | Core game loop, 20 role definitions, 6 sectors, state management, and event handling |
| `events.js` | 7 cities, role-specific arrival narratives, prosperity outcomes, and 56 story events |
| `map.js` | Canvas-based interactive Zambia route map with animated traveler and city tooltips |
| `world.js` | Scrolling pixel-art world renderer reflecting National Fund prosperity states |
| `sound.js` | Procedural Web Audio API sound effects with mute toggle |
| `db.js` | Frontend fetch bridge communicating with `api.php` |
| `api.php` | PHP PDO REST bridge (`register`, `login`, `save_state`, `leaderboard`, `log_event`, `ping`) |
| `tax-trail1.sql` | MariaDB/MySQL schema and seeded `roles` table |

---

## Getting Started

### Option 1: Play Without Saving (Frontend Only)
1. Clone the repository:
   ```bash
   git clone https://github.com/dev-steph/tax-trail.git
   ```
2. Open `index.html` in a browser (or serve the folder with any static HTTP server) and select **PLAY WITHOUT SAVING** on the login screen.

### Option 2: Full Setup with Save Progress & Leaderboard (XAMPP / PHP + MySQL)
1. **Prerequisites:** [XAMPP](https://www.apachefriends.org/) (Apache, PHP 8.2+, MariaDB/MySQL).
2. **Copy project files** into your XAMPP `htdocs` directory (e.g., `htdocs/tax-trail`).
3. **Create and import the database:**
   - Start **Apache** and **MySQL** in the XAMPP Control Panel.
   - Open phpMyAdmin (`http://localhost/phpmyadmin`), create a database named `tax-trail1`, and import `tax-trail1.sql`.
4. **Configure database credentials (if needed):**
   - By default, `api.php` connects to `localhost`, database `tax-trail1`, user `root`, and an empty password (`''`). Update `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS` in `api.php` if your local MySQL configuration differs.
5. **Play:**
   - Visit `http://localhost/tax-trail/` in your browser, register an account, and start your journey.
