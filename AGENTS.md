<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

<!-- LOVABLE:AGENT-RULES -->
## Aturan Struktur Sentra RSDI
- Kerangka admin: `src/components/app-shell.tsx` (sidebar + topbar) dipasang di `__root.tsx` sekitar `<Outlet />`; jangan buat layout `_app`.
- Konfigurasi menu ada di `src/lib/menu.ts` (13 grup, path + nomor tahap); menambah halaman baru berarti menambah item menu + file rute + entri di `src/data/pages.ts`.
- Halaman placeholder memakai `PlaceholderPage` dengan `pageHead(path)` untuk metadata; setiap rute wajib punya `head()` sendiri.
- Data demo sintetis terpusat di `src/data/demo.ts`; jangan menaruh data kesehatan nyata, nomor HP, atau email personel di sana.
- Semua warna memakai token oklch di `src/styles.css` (navy primer, hijau aksen); komponen tidak menulis warna literal.
- Status memakai `StatusBadge`; pemetaan status→warna terpusat di `src/components/status-badge.tsx`.
- Komponen reusable ada di `src/components/common/`: DataTable (cari/filter/paginasi), EmptyState, ErrorState, LoadingState/TableSkeleton, ConfirmDialog, Modal, TextField/SelectField. Gunakan komponen ini, jangan membuat tabel/formulir ad hoc per modul.
- Selama backend belum terhubung, tampilkan penanda "Data Simulasi" (topbar & dashboard); kartu/tombol harus punya aksi nyata; angka demo harus konsisten dengan `src/data/demo.ts` (dites di `src/test/data-konsisten.test.ts`).
- Modul Peserta & Asesmen (Tahap 2): validasi formulir & duplikasi terpusat di `src/lib/asesmen.ts`; unggahan gambar memakai `FileUploadField` (`src/components/common/file-upload.tsx`, JPEG/PNG/WebP maks. 10 MB) dan hanya dipegang sementara di peramban sampai backend terhubung; tanpa diagnosis, ambang gula darah, atau triase otomatis.
- Operational modules share the centralized synthetic model and validation helpers under `src/data/operasional.ts` and `src/lib/operasional.ts`; keep tariff snapshots, activity types, enrollment/payment states, and schedule conflict checks consistent and covered by focused tests.
