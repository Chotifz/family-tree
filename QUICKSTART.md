# Quick Start Guide

## Untuk Developer

### Prerequisites
- Node.js 18.x atau lebih baru
- npm atau yarn

### Installation

1. **Clone atau extract project ini**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   - Navigate ke `http://localhost:3000`
   - Halaman utama: Family tree
   - Admin dashboard: `http://localhost:3000/admin`

### Development Tips

#### Hot Reload
- File akan auto-reload saat Anda save changes
- Refresh browser jika diperlukan

#### Mengedit Data Keluarga
Edit file `lib/familyData.ts`:
```typescript
{
  id: 'unique-id',
  name: 'Nama Lengkap',
  spouse: 'Nama Pasangan', // optional
  photo: '/images/foto.jpg', // optional
  generation: 1,
  children: [ /* array children */ ] // optional
}
```

#### Menambah Foto
1. Simpan foto di folder `public/images/`
2. Gunakan path: `/images/nama-foto.jpg`
3. Atau gunakan URL eksternal

#### Customisasi Theme
Edit `tailwind.config.js`:
- Ubah warna primary
- Tambah shadow baru
- Custom spacing

### Project Structure

```
family-tree/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard
│   │   └── page.tsx
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (Family tree)
│
├── components/            # React components
│   ├── FamilyTreeNode.tsx # Node pohon keluarga
│   └── Stats.tsx          # Statistics cards
│
├── lib/                   # Utilities & data
│   └── familyData.ts      # Family tree data structure
│
├── public/                # Static files
│   └── images/            # Foto anggota keluarga
│       └── default-avatar.svg
│
└── [Config Files]
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── next.config.js
    └── postcss.config.js
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build untuk production
npm start            # Start production server

# Type checking
npx tsc --noEmit     # Check TypeScript errors
```

### Component Guide

#### FamilyTreeNode
Recursive component untuk render family tree:
- Props: `member` (FamilyMember), `isRoot` (boolean)
- Fitur: Expand/collapse, foto, info pasangan & anak
- State: `isExpanded` untuk toggle children

#### Stats
Display statistics:
- Props: `totalMembers`, `totalCouples`, `totalGenerations`, `totalChildren`
- Responsive grid layout
- Gradient cards dengan icons

### Styling

**Tailwind CSS Classes:**
- `btn-primary`: Primary button style
- `btn-secondary`: Secondary button style
- `input-field`: Form input style
- `card`: Card container style
- `shadow-material`: Material design shadow
- `shadow-material-lg`: Larger shadow

**Custom Colors:**
- `primary-50` to `primary-900`: Blue color palette
- Gradient: `bg-gradient-to-br from-primary-50 to-primary-100`

### TypeScript Types

```typescript
interface FamilyMember {
  id: string;           // Unique identifier
  name: string;         // Full name
  spouse?: string;      // Spouse name (optional)
  photo?: string;       // Photo URL (optional)
  generation: number;   // 0 for root, 1 for children, etc.
  children?: FamilyMember[]; // Array of children (optional)
}
```

### Adding Features

#### Authentication
1. Install NextAuth.js
2. Setup providers (Google, email, etc.)
3. Protect `/admin` route

#### Database Integration
1. Choose: Firebase, Supabase, or Prisma + PostgreSQL
2. Create schema based on FamilyMember type
3. Replace static data with API calls
4. Add mutations for CRUD operations

#### File Upload
1. Use library: uploadthing, cloudinary, or AWS S3
2. Add upload button in admin form
3. Store URL in database

#### Export Features
1. Generate PDF: use jsPDF + html2canvas
2. Export JSON: download familyData as file
3. Print view: CSS @media print

### Common Issues

**Port already in use:**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Next Steps

1. ✅ Setup & run project
2. ✅ Explore features
3. 🔄 Customize data & styling
4. 🔄 Add photos
5. 🔄 Integrate database
6. 🔄 Add authentication
7. 🔄 Deploy to production

### Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [React Icons](https://react-icons.github.io/react-icons/)

### Getting Help

- Check README.md untuk overview
- Lihat DEPLOYMENT.md untuk deployment guide
- Read component code untuk detail implementasi
- Search Next.js docs untuk specific features

---

Happy coding! 🚀
