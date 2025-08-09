'use client';
import {useTranslations} from 'next-intl';
import {useRouter, usePathname} from 'next-intl/navigation';

export default function Home() {
  const t = useTranslations('HomePage');
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white shadow-md dark:bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">{t('title')}</h1>
          <nav className="hidden md:flex space-x-4">
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-green-600">{t('home')}</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-green-600">{t('about')}</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-green-600">{t('services')}</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-green-600">{t('research')}</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-green-600">{t('contact')}</a>
          </nav>
          <select onChange={handleLanguageChange} className="border rounded-md p-2 bg-white dark:bg-gray-700">
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </div>
      </header>

      <main className="flex-grow">
        <div className="relative h-[60vh] text-white">
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('/hero-background.jpg')"}}>
            <div className="absolute inset-0 bg-black opacity-60"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h2 className="text-4xl md:text-5xl font-bold">{t('heroTitle')}</h2>
            <p className="text-lg md:text-xl mt-4">{t('heroSubtitle')}</p>
          </div>
        </div>
      </main>

      <footer className="bg-gray-100 dark:bg-gray-800 py-4">
        <div className="container mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Sannda. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}