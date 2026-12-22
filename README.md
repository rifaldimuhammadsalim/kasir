# Landing Page LemonEase POS — Lmonde studio

Landing page responsif satu halaman (multi-file: `index.html`, `styles.css`, `app.js`, `assets/*.png` transparan) siap online di **GitHub Pages**.

## 1. Cara Isi Link Pembayaran Anda
Buka file `index.html` di sekitar baris 30, lalu isi `PAYMENT_LINK`:

```js
window.LMONDE_CONFIG = {
  PAYMENT_LINK: "https://link-pembayaran-anda.com",
  WHATSAPP_NUMBER: "6285124358559",
  ...
};
```

Semua tombol **Beli Sekarang — Rp 309.000** otomatis mengikuti link tersebut. Jika dibiarkan kosong, tombol akan otomatis mengarahkan pembeli ke WhatsApp `0851-2435-8559`.

## 2. Cara Publish ke GitHub Pages
1. Buat repository **Public** baru di GitHub (misal: `lemonease-pos` atau `lmonde-studio`).
2. Push seluruh isi folder ini (`index.html`, `styles.css`, `app.js`, dan folder `assets/`):
   ```bash
   cd ~/Downloads/lmonde-studio-landing
   git remote add origin git@github.com:rifaldimuhammadsalim/lemonease-pos.git
   git push -u origin main
   ```
3. Buka **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
4. Dalam ~1 menit, website langsung live di `https://rifaldimuhammadsalim.github.io/lemonease-pos/`!
