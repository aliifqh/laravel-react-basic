# Laravel React Basic Template

Template dasar untuk aplikasi Laravel + React dengan Inertia.js, Tailwind CSS, dan sistem autentikasi lengkap.

## 🚀 Fitur

- **Laravel 12** dengan Inertia.js
- **React 19** dengan TypeScript
- **Tailwind CSS 4** dengan Radix UI components
- **Laravel Fortify** untuk autentikasi
- **Two-Factor Authentication** (2FA)
- **Dark/Light mode** toggle
- **Responsive design**
- **Role-based access** (Admin/User)
- **Testing setup** dengan Pest

## 📋 Requirements

- PHP 8.2+
- Node.js 18+
- Composer
- NPM/Yarn

## ⚡ Quick Start

### 1. Clone & Install

```bash
git clone <repository-url>
cd laravel-react-basic
composer install
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env
php artisan key:generate
```

### 3. Database Setup

```bash
# SQLite (default)
touch database/database.sqlite

# Atau MySQL/PostgreSQL
# Update .env dengan database credentials
```

### 4. Run Migrations & Seeders

```bash
php artisan migrate
php artisan db:seed
```

### 5. Start Development

```bash
# Single command untuk semua services
composer run dev

# Atau manual
php artisan serve
npm run dev
```

## 🔐 Default Login Credentials

### Admin User
- **Email:** `admin@example.com`
- **Password:** `admin123`
- **Role:** Administrator

### Test User
- **Email:** `user@example.com`
- **Password:** `password`
- **Role:** User

## 🛠️ Development Commands

```bash
# Development dengan semua services
composer run dev

# Development dengan SSR
composer run dev:ssr

# Testing
composer run test

# Code formatting
npm run format
npm run lint

# Type checking
npm run types
```

## 📁 Project Structure

```
├── app/
│   ├── Http/Controllers/     # Laravel Controllers
│   ├── Models/              # Eloquent Models
│   └── Providers/           # Service Providers
├── database/
│   ├── migrations/          # Database migrations
│   └── seeders/            # Database seeders
├── resources/
│   ├── js/
│   │   ├── components/      # React components
│   │   ├── layouts/         # Layout components
│   │   ├── pages/           # Inertia pages
│   │   └── hooks/           # Custom React hooks
│   └── css/                # Stylesheets
└── routes/                 # Route definitions
```

## 🎨 UI Components

Template ini menggunakan:
- **Radix UI** untuk accessible components
- **Tailwind CSS** untuk styling
- **Lucide React** untuk icons
- **Class Variance Authority** untuk component variants

## 🔧 Customization

### Menambah Role Baru

1. Update migration `add_role_to_users_table.php`
2. Update User model methods
3. Update seeders

### Menambah Komponen UI

```bash
# Buat component baru
touch resources/js/components/ui/new-component.tsx
```

### Menambah Page Baru

```bash
# Buat page baru
touch resources/js/pages/new-page.tsx

# Tambah route di routes/web.php
```

## 🚀 Deployment

### Production Build

```bash
npm run build
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Environment Variables

Pastikan set environment variables untuk production:
- `APP_ENV=production`
- `APP_DEBUG=false`
- `DB_*` variables
- `MAIL_*` variables

## 📚 Documentation

- [Laravel Documentation](https://laravel.com/docs)
- [Inertia.js Documentation](https://inertiajs.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - lihat file [LICENSE](LICENSE) untuk detail.

---

**Happy Coding! 🎉**
