# Tax Trail — Journey Across Zambia

Educational journey game: travel Zambia as one of five roles and learn how tax choices shape your livelihood and public services.

## Roles (from campaign briefs)

| Role | Sector | Themes |
|------|--------|--------|
| **Farmer** | Agriculture | TPIN, FRA, fertiliser programmes, customs, audits, VAT threshold |
| **Construction Worker** | Construction | TPIN, PAYE, payslips, workplace rights, loans, starting a firm |
| **Doctor** | Health | Clinic registration, receipts, payroll, imports, Tax Clearance |
| **Pharmacist** | Health | Pharmacy licence, authorised stock, e-invoices, tenders |
| **Software Developer** | Technology | TPIN, PACRA, VAT, government ICT tenders, foreign income |

Players are always addressed by **their username** (not fixed character names).

## Branching gameplay (yes — dynamic)

Choices are **not** a single linear path:

1. **Immediate branches** — many choices set `nextEventId` to a different follow-up scenario (`branchOnly` events only appear on that path).
2. **Path flags** — choices set flags/badges (`HAS_TPIN`, `INFORMAL_FARMER`, `FORMAL_JOB`, …). Later events/options use `requireFlag` / `excludeFlag` / `requireBadge`.
3. **Inventory gates** — market purchases fill role resources; some choices need `requireRes` (e.g. enough fertiliser or medicine stock).
4. **Next city** — `pickNextCity()` scores unvisited destinations from your flags, fund level, and randomness (compliance pulls toward capital/industry; informal paths toward border/factory towns).
5. **National fund** — compliance raises/lowers public services (roads, hospitals, schools, water) that you see on the map and in results.

Example: register for a TPIN in Livingstone → unlock formal markets and cleaner later options; stay informal → different branches and weaker access to programmes/tenders.

## Run with XAMPP (save & continue)

1. **Start XAMPP** — Apache + MySQL.
2. **Project folder** (already deployable):
   ```
   C:\xampp\htdocs\tax-trail\
   ```
3. **Create database** in phpMyAdmin (`http://localhost/phpmyadmin`):
   - New database name: `tax-trail1`
   - Import file: `tax-trail1.sql` from the project folder  
   Or CLI:
   ```bat
   C:\xampp\mysql\bin\mysql.exe -u root -e "CREATE DATABASE IF NOT EXISTS `tax-trail1` CHARACTER SET utf8mb4;"
   C:\xampp\mysql\bin\mysql.exe -u root tax-trail1 < C:\xampp\htdocs\tax-trail\tax-trail1.sql
   ```
4. Open the game: **`http://localhost/tax-trail/`**
5. **Register / Login** to save progress. Guests can play without saving.
6. Progress autosaves after each choice, city change, and game end. Log in again to continue.

### DB config (`api.php`)

Default XAMPP:

- Host: `localhost`
- Database: `tax-trail1`
- User: `root`
- Password: *(empty)*

## Project files

| File | Purpose |
|------|---------|
| `events.js` | Cities, scenarios, branches, market catalogues |
| `game.js` | Roles, engine, flags, screens, username personalization |
| `world.js` / `map.js` | World strip & journey map |
| `api.php` / `db.js` | Login, save state, event log, leaderboard |
| `tax-trail1.sql` | MySQL schema + role seed data |
| `style.css` / `index.html` | UI |

## Notes

- Open via **`http://localhost/...`**, not `file://` — PHP/MySQL only works through Apache.
- `Roles definitions/` holds the campaign Word docs the roles were based on.
