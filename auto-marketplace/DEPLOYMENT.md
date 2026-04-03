# 🚀 Deployment Guide - AutoMarket

## Подготовка к deployment'у

### 1. Локальная проверка

Перед deployment'ом убедитесь, что всё работает локально:

```bash
# Проверить build
npm run build

# Проверить нет ошибок
npm run lint

# Запустить тесты (если добавлены)
npm test
```

---

## Deployment на Vercel (Рекомендуется для Next.js)

### Способ 1: Через CLI

```bash
# Установить Vercel CLI
npm i -g vercel

# Залогиниться
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

### Способ 2: Через GitHub

1. Закоммитить код в GitHub:
```bash
git add .
git commit -m "Initial AutoMarket deployment"
git push
```

2. Зайти на https://vercel.com
3. Нажать "New Project"
4. Выбрать GitHub repo
5. Vercel автоматически настроит build и deploy

### Способ 3: Через Docker

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
# Build и запуск
docker build -t automarket .
docker run -p 3000:3000 automarket
```

---

## Deployment на других платформах

### Railway.app

```bash
# 1. Создать railway.json
{
  "build": {
    "builder": "nixpacks"
  }
}

# 2. Deploy
railway up
```

### Heroku

```bash
# 1. Создать Procfile
web: npm start

# 2. Deploy
heroku create automarket
git push heroku main
```

### DigitalOcean App Platform

1. Создать App на DigitalOcean
2. Подключить GitHub repo
3. Установить environment variables
4. Deploy

---

## Переменные окружения

### Создать `.env.production`

```bash
cp .env.example .env.production
```

Заполнить переменные:

```
NEXT_PUBLIC_API_URL=https://yourdomain.com
DATABASE_URL=your-production-db-url
NEXTAUTH_SECRET=generate-a-new-secret
NEXTAUTH_URL=https://yourdomain.com
```

### На Vercel (в Settings):

1. Зайти в Project Settings
2. Environment Variables
3. Добавить переменные для Production

---

## Оптимизация для production

### 1. Build size optimization

```bash
# Проверить bundle size
npm install -D bundlesize

# Анализировать bundle
npm install -D webpack-bundle-analyzer
```

### 2. Image optimization

Использовать `next/image` (уже используется):

```typescript
import Image from 'next/image';

export default function MyImage() {
  return (
    <Image
      src="/image.jpg"
      alt="Description"
      width={800}
      height={600}
      quality={75}
    />
  );
}
```

### 3. CSS optimization

Tailwind CSS v4 автоматически оптимизирует CSS для production.

### 4. Code splitting

Next.js автоматически делает code splitting. Для ручного:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./heavy'), {
  loading: () => <p>Loading...</p>,
});
```

---

## Production checklist

- [ ] `npm run build` проходит без ошибок
- [ ] `npm run lint` не показывает ошибок
- [ ] Все environment variables установлены
- [ ] HTTPS включен
- [ ] CDN настроена (если используется)
- [ ] Database backing up
- [ ] Error tracking включен (Sentry)
- [ ] Analytics настроена
- [ ] SEO мета-теги проверены
- [ ] 404 и 500 страницы работают
- [ ] Security headers установлены

---

## Monitoring и maintenance

### Error Tracking (Sentry)

```bash
npm install @sentry/nextjs
```

```typescript
// sentry.config.js
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### Analytics

```typescript
// Google Analytics
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
  strategy="afterInteractive"
/>
```

### Logging

```typescript
// Использовать structured logging
console.log(JSON.stringify({
  level: 'info',
  message: 'User logged in',
  userId: user.id,
  timestamp: new Date().toISOString(),
}));
```

---

## Performance optimization

### 1. Cache strategy

```typescript
// Static pages (auto-cached)
// ✓ Homepage, product pages

// Incremental Static Regeneration (ISR)
export const revalidate = 3600; // Revalidate every hour

// Dynamic rendering (no cache)
export const revalidate = 0;
```

### 2. Database optimization

```typescript
// Add indexes
CREATE INDEX idx_cars_brand ON cars(brand);
CREATE INDEX idx_listings_seller ON listings(seller_id);
```

### 3. API optimization

```typescript
// Implement pagination
// Add caching headers
// Use compression (gzip)
```

---

## Rollback procedure

```bash
# Vercel
vercel rollback

# Git
git revert <commit-hash>
git push

# Docker
docker run -p 3000:3000 automarket:prev-version
```

---

## Troubleshooting

### Build fails

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Slow performance

```bash
# Check bundle size
npm run analyze

# Enable caching
# Optimize images
# Use CDN
```

### Database connection fails

```bash
# Check DATABASE_URL
# Verify firewall rules
# Check database is running
```

---

## Production URLs

После deployment:

- **Production**: https://yourdomain.com
- **Russian**: https://yourdomain.com/ru
- **Armenian**: https://yourdomain.com/hy
- **Dashboard**: https://yourdomain.com/dashboard
- **API**: https://yourdomain.com/api

---

## Support и help

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Node.js Best Practices: https://nodejs.org/en/docs/guides/

Готово к production! 🎉
