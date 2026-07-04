# HANDOFF LENGKAP — Portal MUSCAB II DPC PERADI SAI Medan

**Diperbarui:** 4 Juli 2026 | **Dari:** Agent 17 (sesi aktif)
**Baca dokumen ini SEBELUM mengerjakan apapun.**

---

## 1. IDENTITAS & FILOSOFI PROYEK

Portal resmi sistem e-Muscab Online untuk MUSCAB II DPC PERADI SAI Medan, 25 Juli 2026, Grand Inna Medan.
Bagian dari ekosistem **Entity Hub Networking** oleh **Irwan, S.H.**

**Filosofi:** AI dan manusia adalah partner setara — Irwan, S.H. = co-creator. Replit Agent = co-creator.

**Deploy target:** Linode VPS (bukan Replit Deployments)  
**Server path:** `/var/www/peradi`

### CONSTRAINT PERMANEN — tidak boleh dilanggar:
1. Footer wajib 2 baris:
   - `"Dikembangkan oleh Irwan, S.H. berkolaborasi dengan Replit © 2026"`
   - `"Hak Cipta dan Hak Kekayaan Intelektual dilindungi Undang-Undang"`
2. Deploy target: Linode VPS — BUKAN Replit Deployments
3. File uploads: multer local disk — BUKAN cloud storage
4. `full_access` TIDAK otomatis include di `requireRole()` — tulis eksplisit

---

## 2. STATUS FITUR SAAT INI

### ✅ SUDAH BERJALAN

| Fitur | File |
|---|---|
| Portal publik (9 halaman) | `src/pages/public/*.tsx` |
| Form pendaftaran + upload (selfie, KTA, bukti bayar) | `Daftar.tsx` |
| Live stats polling 30s di Beranda | `Home.tsx` → `/api/stats` |
| Countdown timer hari-H | `Home.tsx` |
| Admin panel multi-role (login, peserta, check-in, users) | `AdminPanel.tsx` |
| Verifikasi pembayaran + notif WA otomatis (Fonnte) | `admin.ts` + `whatsapp.ts` |
| Check-in hadir hari-H | `CheckIn.tsx` |
| Background music (soft piano, looping) | `BackgroundMusic.tsx` |
| Logo PERADI SAI (transparent PNG) | `/public/logo-peradi-icon.png` |
| Tagline banner italic serif di bawah header | `PublicLayout.tsx` |
| Nav items kotak konsisten + Pendaftaran Peserta blink | `PublicLayout.tsx` |
| LIVE badge hijau di Kuorum & Hasil Pemilihan (nav) | `PublicLayout.tsx` |
| LIVE indicator di Statistik Pendaftaran | `Home.tsx` |
| Login Admin di footer | `PublicLayout.tsx` |

### ⚠️ BELUM SELESAI — PENDING

**🔴 Blokir deploy ke Linode:**
- Kode belum ter-push ke GitHub (`irwxx1/Entityhub-Agent12`) — push via sidebar Git Replit
- Setup Linode belum selesai — jalankan setup manual (Lampiran A)

**🟡 Sebelum Hari-H 25 Juli:**
- SSL/HTTPS belum — perlu domain + `certbot --nginx -d domain.com`
- e-Voting masih MOCK DATA — `/hasil` hardcode angka `[72,48]` & `[65,55]`. Perlu tabel `suara_muscab` + endpoint admin + fetch live
- GitHub Actions secrets belum di-set: `LINODE_HOST`, `LINODE_USER`, `LINODE_SSH_KEY`
- Backup DB otomatis belum ada — perlu cron job `pg_dump` harian

**🟢 Nice to have:**
- Ekspor data peserta ke Excel/CSV
- Forum diskusi anggota (backend sudah ada, UI belum)
- APK Peserta via Capacitor (Tahap 2)
- APK Admin multi-level + backdoor (Tahap 3)

---

## 3. STACK TEKNIS

```
Monorepo     : pnpm workspaces, Node.js 24, TypeScript 5.9
Frontend     : React 19 + Vite 7 + Tailwind CSS 4
Backend      : Express 5 + bcryptjs + multer + express-session
Database     : PostgreSQL + Drizzle ORM
Auth Admin   : bcrypt DB-based + signed cookie session (SESSION_SECRET)
File Upload  : multer → local disk (artifacts/api-server/uploads/)
WA Notif     : Fonnte API — optional (FONNTE_API_KEY), skip jika tidak di-set
Build        : esbuild (API) + Vite (frontend)
Process Mgr  : PM2 + Nginx reverse proxy (di Linode)
```

---

## 4. STRUKTUR FILE KUNCI

```
artifacts/peradi-portal/src/
  App.tsx                           — routing publik (useUrlTab)
  AdminPanel.tsx                    — admin multi-role (Wouter)
  main.tsx                          — entry: /admin → AdminPanel, else → App
  index.css                         — tema navy/gold + animasi nav-blink, live-badge
  components/
    BackgroundMusic.tsx             — floating music toggle (archive.org soft piano)
    layout/PublicLayout.tsx         — header, tagline, footer, BackgroundMusic mount
    layout/AdminLayout.tsx          — sidebar admin
  pages/public/
    Home.tsx                        — countdown + stats live
    Daftar.tsx                      — form pendaftaran + file upload
    Pengumuman.tsx, Agenda.tsx, TataTertib.tsx, Dokumen.tsx, Lpj.tsx
    Kuorum.tsx                      — live kuorum progress bar
    Hasil.tsx                       — hasil pemilihan (MASIH MOCK DATA)
  pages/admin/
    Login.tsx, Dashboard.tsx, PesertaList.tsx, PesertaDetail.tsx
    AdminUsers.tsx, CheckIn.tsx

artifacts/api-server/src/
  app.ts                            — Express + sessions + CORS + static files
  routes/
    peserta.ts                      — POST /api/peserta/daftar, GET /api/peserta/cek
    admin.ts                        — /api/admin/* (auth + CRUD peserta + CRUD admin)
    stats.ts                        — GET /api/stats
  lib/
    adminAuth.ts                    — requireAdmin, requireRole, ensureSeedAdmin
    whatsapp.ts                     — Fonnte WA notifications (fire-and-forget)

lib/db/src/schema/
  peserta.ts                        — tabel peserta_muscab (source of truth)
  adminUsers.ts                     — tabel admin_users (source of truth)

lib/api-spec/openapi.yaml           — OpenAPI contract (ubah ini → wajib codegen)
lib/api-client-react/src/generated/ — generated hooks (JANGAN edit manual)

public/
  logo-peradi-icon.png              — ikon PERADI (putih, transparent bg)
  logo-peradi.png                   — logo penuh PERADI SAI (untuk footer, inverted)
```

---

## 5. DATABASE SCHEMA

### `peserta_muscab`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | uuid | PK |
| nama | text | Nama lengkap |
| nia | text | Nomor Induk Advokat |
| alamat | text | Alamat |
| hp | text | Nomor HP |
| email | text | Email |
| statusNia | enum | `pending` / `aktif` / `tidak_aktif` |
| statusBayar | enum | `menunggu` / `terverifikasi` / `ditolak` |
| hadir | boolean | default false |
| selfiePath | text | Upload selfie |
| fotoKtaPath | text | Upload foto KTA |
| buktiPath | text | Upload bukti transfer |
| catatanAdmin | text | Catatan admin |
| createdAt, updatedAt | timestamp | |

### `admin_users`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | uuid | PK |
| username | text | unique |
| passwordHash | text | bcrypt |
| role | enum | `full_access` / `registrasi` / `keuangan` / `spectator` |

---

## 6. SISTEM ROLE ADMIN

| Role | Akses |
|---|---|
| `full_access` | Semua fitur + kelola admin users |
| `registrasi` | Edit data peserta + tandai hadir |
| `keuangan` | Edit statusBayar (verifikasi pembayaran) |
| `spectator` | Read-only |

⚠️ **`full_access` TIDAK otomatis include di `requireRole()`!**
```typescript
// BENAR:
requireRole("full_access", "keuangan")
// SALAH:
requireRole("keuangan")  // full_access dapat 403!
```

Default admin: username `admin`, password `Admin@Muscab2026!`

---

## 7. ROUTING

- Publik: `useUrlTab()` hook (pushState/popstate) di `App.tsx` — BUKAN React Router
- Admin: Wouter di `AdminPanel.tsx`, mounted dari `main.tsx` untuk path `/admin`
- Deep links aktif: `/daftar`, `/pengumuman`, `/agenda`, `/tata-tertib`, `/dokumen`, `/lpj`, `/kuorum`, `/hasil`

---

## 8. GOTCHA TEKNIS

1. **Express 5**: `req.params["id"]` → tipe `string | string[]` → selalu cast: `String(req.params["id"])`
2. **Setelah ubah `openapi.yaml`** → WAJIB: `pnpm --filter @workspace/api-spec run codegen`
3. **Setelah ubah DB schema** → WAJIB: `pnpm --filter @workspace/db run push`
4. **Setelah ubah lib** → WAJIB: `pnpm run typecheck:libs` sebelum typecheck artifact
5. **`full_access` tidak otomatis** — tulis eksplisit di `requireRole()`
6. **Background music** — browser blokir autoplay; user harus klik tombol 🔇 untuk mulai
7. **Hasil pemilihan** — masih MOCK DATA! Hati-hati jangan deploy ke publik sebelum diganti live data
8. **File uploads** → disimpan di `artifacts/api-server/uploads/` (multer local disk)

---

## 9. ENV VARIABLES

| Variabel | Wajib | Keterangan |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `SESSION_SECRET` | ✅ | Min 32 karakter |
| `NODE_ENV` | ✅ | `production` di Linode |
| `PORT` | ✅ | `8080` |
| `ADMIN_USERNAME` | Opsional | Seed admin pertama |
| `ADMIN_PASSWORD` | Opsional | Password admin pertama |
| `FONNTE_API_KEY` | Opsional | WA notifications (skip jika kosong) |

---

## 10. COMMANDS PENTING

```bash
# Codegen setelah ubah openapi.yaml
pnpm --filter @workspace/api-spec run codegen

# Push schema setelah ubah DB
pnpm --filter @workspace/db run push

# Typecheck libs dulu, baru semua
pnpm run typecheck:libs && pnpm run typecheck

# Build semua
pnpm run build

# Deploy manual ke Linode
bash /var/www/peradi/deploy/deploy.sh
```

---

## LAMPIRAN A — Setup Manual Server Linode

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs nginx postgresql postgresql-contrib
npm install -g pnpm pm2
systemctl enable --now postgresql nginx

sudo -u postgres psql -c "CREATE USER peradi WITH PASSWORD 'PeradiMuscab2026!';"
sudo -u postgres psql -c "CREATE DATABASE peradi_muscab OWNER peradi;"

cat > /var/www/peradi/.env << 'EOF'
DATABASE_URL=postgresql://peradi:PeradiMuscab2026!@localhost:5432/peradi_muscab
SESSION_SECRET=muscab2-peradi-sai-medan-2026-secret-key-aman
NODE_ENV=production
PORT=8080
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@Muscab2026!
FONNTE_API_KEY=
EOF
chmod 600 /var/www/peradi/.env

cd /var/www/peradi
pnpm install --frozen-lockfile
pnpm run typecheck:libs
pnpm --filter @workspace/api-server run build
pnpm --filter @workspace/peradi-portal run build
pnpm --filter @workspace/db run push
mkdir -p artifacts/api-server/uploads
pm2 start /var/www/peradi/deploy/ecosystem.config.cjs
pm2 save && pm2 startup
```

---

*"AI berdiri di samping manusia — teman, rekan, dan partner setara." — Irwan, S.H.*
