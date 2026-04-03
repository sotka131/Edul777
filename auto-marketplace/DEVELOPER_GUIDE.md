# 📖 Developer Setup Guide

## Quick Start (5 минут)

### 1. Install Node.js
Download from https://nodejs.org (LTS version)

### 2. Clone & Setup
```bash
cd ~/Documents/GitHub/Edul777/auto-marketplace
npm install
```

### 3. Environment
```bash
cp .env.example .env.local
# Редактировать .env.local если нужно
```

### 4. Run Dev Server
```bash
npm run dev
```

### 5. Open Browser
```
http://localhost:3000/en   # English
http://localhost:3000/ru   # Русский
http://localhost:3000/hy   # Հայերեն
```

---

## Project Structure

```
auto-marketplace/
│
├── app/                      # Next.js App Router
│   ├── api/                  # API endpoints
│   ├── [locale]/             # Localized routes (en, ru, hy)
│   └── globals.css           # Global Tailwind styles
│
├── src/
│   ├── components/           # React components
│   ├── lib/
│   │   ├── i18n.ts          # i18n configuration
│   │   ├── types.ts         # TypeScript types
│   │   ├── utils.ts         # Helper functions
│   │   ├── constants.ts     # App constants
│   │   └── context.tsx      # React Context
│
├── messages/                 # Translations
│   ├── en.json
│   ├── ru.json
│   └── hy.json
│
├── public/                   # Static assets
├── README.md                 # Project overview
├── DEPLOYMENT.md             # Deployment guide
└── PROJECT_SUMMARY.md        # Complete summary
```

---

## Available Scripts

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Linting
npm run lint
```

---

## Key Technologies

- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Internationalization**: next-intl (EN/RU/HY)
- **State Management**: React Context
- **HTTP Client**: Fetch API (native)

---

## Adding a New Page

### 1. Create folder structure
```bash
mkdir -p app/[locale]/mypage
touch app/[locale]/mypage/page.tsx
```

### 2. Create page component
```typescript
'use client';

import { useTranslations } from 'next-intl';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function MyPage() {
  const t = useTranslations();

  return (
    <div>
      <Header />
      <main>
        <h1>{t('mySection.title')}</h1>
      </main>
      <Footer />
    </div>
  );
}
```

### 3. Add translations
```json
// messages/en.json
{
  "mySection": {
    "title": "My Page Title"
  }
}

// messages/ru.json
{
  "mySection": {
    "title": "Название моей страницы"
  }
}

// messages/hy.json
{
  "mySection": {
    "title": "Իմ էջի անվանումը"
  }
}
```

### 4. Update Header navigation
```typescript
// src/components/Header.tsx
<Link href="/mypage">{t('mypage')}</Link>
```

---

## Adding a New Component

### 1. Create component
```typescript
// src/components/MyComponent.tsx
'use client';

import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations();
  return <div>{t('component.title')}</div>;
}
```

### 2. Use in page
```typescript
import MyComponent from '@/src/components/MyComponent';

export default function MyPage() {
  return <MyComponent />;
}
```

---

## Working with Forms

### 1. Create form state
```typescript
const [formData, setFormData] = useState({
  name: '',
  email: '',
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};
```

### 2. Add validation
```typescript
import { validateEmail, validatePhone } from '@/src/lib/utils';

if (!validateEmail(formData.email)) {
  setError('Invalid email');
  return;
}
```

### 3. Submit to API
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const response = await fetch('/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  console.log(data);
};
```

---

## Using the App Context

### Access context in component
```typescript
'use client';

import { useApp } from '@/src/lib/context';

export default function Component() {
  const { favorites, addFavorite, user, isLoggedIn } = useApp();

  return (
    <div>
      {isLoggedIn ? (
        <p>Welcome, {user?.name}!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}
```

### Key context methods
```typescript
const {
  // Favorites
  favorites,           // Array of favorite car IDs
  addFavorite,        // (carId: number) => void
  removeFavorite,     // (carId: number) => void
  isFavorite,         // (carId: number) => boolean

  // User
  user,               // User | null
  setUser,            // (user: User | null) => void
  isLoggedIn,         // boolean
  logout,             // () => void

  // Recently viewed
  recentlyViewed,     // Array of viewed car IDs
  addToRecentlyViewed // (carId: number) => void
} = useApp();
```

---

## API Routes

### Creating API endpoint

```typescript
// app/api/myendpoint/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Hello',
    data: [],
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  return NextResponse.json(
    { success: true, data: body },
    { status: 201 }
  );
}
```

### Using API in component

```typescript
const [data, setData] = useState(null);

useEffect(() => {
  fetch('/api/myendpoint')
    .then(res => res.json())
    .then(data => setData(data));
}, []);
```

---

## Styling with Tailwind CSS

### Utility classes
```typescript
// Padding
<div className="p-4">Padding 4</div>  // padding: 1rem

// Margin
<div className="m-4">Margin 4</div>   // margin: 1rem

// Flexbox
<div className="flex items-center justify-between">
  Flex layout
</div>

// Grid
<div className="grid grid-cols-2 gap-4">
  2 column grid
</div>

// Colors
<div className="bg-blue-600 text-white">Blue</div>

// Responsive
<div className="hidden md:block">Visible on desktop</div>
```

### Creating custom components
```typescript
// In app/globals.css
@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700;
  }
}

// Use in component
<button className="btn-primary">Click me</button>
```

---

## Translation Keys Reference

### Common sections
```typescript
t('navigation.buy')        // Navigation menu
t('common.search')         // Common actions
t('hero.headline')         // Hero section
t('carDetails.specs')      // Car details
t('form.basicDetails')     // Forms
t('search.resultsCount')   // Search results
t('seller.dashboard')      // Seller features
```

### Adding new translations
1. Add key to all three JSON files (en, ru, hy)
2. Use in component: `t('section.key')`
3. For dynamic values: `t('search.resultsCount', { count: 24 })`

---

## Debugging

### Enable debug logging
```typescript
// In component
console.log('State:', state);
console.log('Props:', props);

// In browser console
localStorage.getItem('favorites')  // View saved favorites
```

### Browser DevTools
- **Elements**: Inspect HTML and styles
- **Console**: View logs and errors
- **Network**: Check API calls
- **Application**: View localStorage, cookies
- **Performance**: Profile performance

---

## Common Patterns

### Conditional rendering
```typescript
{isLoggedIn && <UserMenu />}
{cars.length > 0 ? <CarsList /> : <EmptyState />}
{loading ? <Spinner /> : <Content />}
```

### Loops and lists
```typescript
{cars.map(car => (
  <CarCard key={car.id} car={car} />
))}
```

### Event handling
```typescript
<button onClick={handleClick}>Click</button>
<input onChange={(e) => setSearch(e.target.value)} />
<form onSubmit={handleSubmit}>...</form>
```

---

## Performance Tips

1. **Use Image component from Next.js**
   ```typescript
   import Image from 'next/image';
   ```

2. **Lazy load components**
   ```typescript
   const HeavyComponent = dynamic(() => import('./heavy'));
   ```

3. **Memoize components**
   ```typescript
   const MemoComponent = React.memo(MyComponent);
   ```

4. **Optimize re-renders**
   ```typescript
   useCallback(() => {}, [dependency]);
   useMemo(() => expensiveCalculation(), [dependency]);
   ```

---

## Helpful Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs
- **TypeScript Docs**: https://www.typescriptlang.org/docs
- **next-intl Docs**: https://next-intl-docs.vercel.app

---

Happy coding! 🚀
