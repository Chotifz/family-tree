# Panduan Deployment

## Opsi 1: Vercel (Recommended)

Vercel adalah platform yang dibuat oleh creator Next.js dan paling mudah untuk deployment.

### Langkah-langkah:

1. **Push code ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy ke Vercel**
   - Kunjungi [vercel.com](https://vercel.com)
   - Sign up/Login dengan GitHub
   - Klik "New Project"
   - Import repository GitHub Anda
   - Vercel akan otomatis detect Next.js dan setup konfigurasi
   - Klik "Deploy"

3. **Website Anda live!**
   - Vercel akan memberikan URL gratis (misalnya: family-tree.vercel.app)
   - Setiap push ke GitHub akan otomatis deploy ulang

### Custom Domain (Opsional)

Di Vercel dashboard:
1. Pilih project Anda
2. Go to Settings → Domains
3. Add domain yang Anda miliki
4. Follow instruksi DNS configuration

---

## Opsi 2: Netlify

### Langkah-langkah:

1. **Push code ke GitHub** (sama seperti di atas)

2. **Deploy ke Netlify**
   - Kunjungi [netlify.com](https://netlify.com)
   - Sign up/Login
   - Klik "Add new site" → "Import an existing project"
   - Connect ke GitHub dan pilih repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Klik "Deploy site"

---

## Opsi 3: Self-Hosting (VPS/Cloud Server)

### Prasyarat:
- VPS atau cloud server (DigitalOcean, AWS, Google Cloud, dll)
- Node.js installed
- Domain (opsional)

### Langkah-langkah:

1. **Setup Server**
   ```bash
   # Update system
   sudo apt update
   sudo apt upgrade

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs

   # Install PM2 (process manager)
   sudo npm install -g pm2
   ```

2. **Clone & Setup Project**
   ```bash
   # Clone repository
   git clone <your-repo-url>
   cd family-tree

   # Install dependencies
   npm install

   # Build untuk production
   npm run build
   ```

3. **Jalankan dengan PM2**
   ```bash
   # Start aplikasi
   pm2 start npm --name "family-tree" -- start

   # Setup auto-start on reboot
   pm2 startup
   pm2 save
   ```

4. **Setup Nginx (Reverse Proxy)**
   ```bash
   sudo apt install nginx

   # Buat konfigurasi
   sudo nano /etc/nginx/sites-available/family-tree
   ```

   Isi dengan:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   ```bash
   # Enable site
   sudo ln -s /etc/nginx/sites-available/family-tree /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

5. **Setup SSL dengan Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Environment Variables (Jika Diperlukan)

Jika Anda menambahkan database atau API keys:

1. Buat file `.env.local` di root project:
   ```
   DATABASE_URL=your-database-url
   NEXT_PUBLIC_API_URL=your-api-url
   ```

2. Di Vercel/Netlify:
   - Go to project settings
   - Environment Variables
   - Add variabel yang sama

---

## Update & Maintenance

### Vercel/Netlify:
- Push changes ke GitHub
- Otomatis deploy

### Self-Hosted:
```bash
cd family-tree
git pull origin main
npm install
npm run build
pm2 restart family-tree
```

---

## Monitoring

### Vercel/Netlify:
- Built-in analytics di dashboard
- Real-time logs

### Self-Hosted:
```bash
# View logs
pm2 logs family-tree

# Monitor resources
pm2 monit
```

---

## Troubleshooting

### Error saat build:
- Pastikan semua dependencies terinstall
- Check Node.js version (minimum 18.x)

### Website tidak bisa diakses:
- Check firewall rules (port 80, 443)
- Verify DNS settings
- Check nginx/pm2 status

### Performance issues:
- Enable caching di Nginx
- Optimize images
- Consider CDN untuk static assets

---

## Resources

- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [PM2 Documentation](https://pm2.keymetrics.io/docs)
