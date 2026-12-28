# Deploy ke Cloudflare

1. `npm install` lalu `npx wrangler login` (akun khusus kelurahan).
2. `npx wrangler d1 create kelurahan-db`, salin `database_id` ke `wrangler.toml`.
3. `npx wrangler d1 execute kelurahan-db --remote --file=schema.sql`
4. `npx wrangler pages project create kelurahan-gunung-lingai`
5. `npx wrangler pages secret put ADMIN_PASSWORD` (pakai kata sandi panjang dan unik).
6. `npm run build` lalu `npx wrangler pages deploy`
7. Login di /admin/login (isian nama bebas, yang dicek kata sandi), lalu simpan ulang tiap bagian.
