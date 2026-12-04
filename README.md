# cekdevpulse

Project uji coba untuk mengecek semua fitur tab **Git & CI** di **DevPulse**.

## 1. Hubungkan ke DevPulse (Lokal + Remote)
1. Buka DevPulse -> tab **Git & CI**.
2. Klik **Set GitHub PAT** (atau **Update PAT**) dan masukkan GitHub Personal Access Token dengan izin:
   - Fine-grained PAT: `Actions: Read-only` + `Deployments: Read-only` + `Commit statuses: Read-only`
   - Classic PAT: scope `repo` (atau `public_repo` jika repo public)
3. Klik **Repos**:
   - **GitHub Repos**: `muhammadwildanskyyy/cekdevpulse`
   - **Local Git Scan Folders**: `~/Programming`

## 2. Cek Fitur Dirty Git Repositories (Lokal)
- File `LOCAL_DRAFT.txt` sengaja dibiarkan **untracked** agar DevPulse langsung menampilkan `cekdevpulse` dengan `1 uncommitted`.
- Setelah repo di-push ke `origin/main`, buat commit baru tanpa push untuk mengetes penghitung **unpushed commits** (`ahead of origin/main`).

## 3. Cek GitHub Actions (Success / Running / Failure)
Push repo ini ke GitHub:
```zsh
gh repo create cekdevpulse --public --source=. --remote=origin --push
```
- Push pertama menjalankan workflow **DevPulse CI Check** (`.github/workflows/ci.yml`) -> muncul di DevPulse sebagai `Success` (atau `Running` saat sedang berjalan).
- Untuk mengetes status **Failure**, buka tab Actions di GitHub -> pilih **DevPulse CI Check** -> **Run workflow** -> centang `should_fail = true`.

## 4. Cek Vercel Deployments
Hubungkan repo ini di dashboard Vercel.
Catatan: DevPulse memprioritaskan **GitHub Actions** jika repo memiliki riwayat `workflow_runs`. Jika ingin melihat status `Vercel • Production` secara langsung di baris repo ini, Anda bisa menguji pada repo Vercel lain yang tidak memiliki `.github/workflows/*.yml`.
