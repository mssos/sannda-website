'use client';
import {useTranslations} from 'next-intl';
import {useRouter, usePathname} from 'next-intl/navigation';

export default function Header() {
  const t = useTranslations('HomePage');
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    router.replace(pathname, {locale: nextLocale});
  };

  return (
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
  );
}
