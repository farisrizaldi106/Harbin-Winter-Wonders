import { useEffect, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from './data/translations';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AttractionsSection from './components/AttractionsSection';
import AttractionModal from './components/AttractionModal';
import SurvivalGuideSection from './components/SurvivalGuideSection';
import VisitorInfoSection from './components/VisitorInfoSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

const THEME_STORAGE_KEY = 'harbin-winter-wonders-theme-v1';
const LANG_STORAGE_KEY = 'harbin-winter-wonders-lang-v1';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved && TRANSLATIONS[saved] ? saved : 'EN';
    } catch {
      return 'EN';
    }
  });

  const [tempUnit, setTempUnit] = useState('C');
  const [selectedAttractionId, setSelectedAttractionId] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f4f8fc' : '#040914');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const langObj = LANGUAGES.find((entry) => entry.code === lang) || LANGUAGES[0];
    document.documentElement.setAttribute('lang', langObj.htmlLang);
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.metaTitle]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)' }}
    >
      <Navbar
        t={t}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={setLang}
        tempUnit={tempUnit}
        onToggleTemp={setTempUnit}
      />

      <main>
        <HeroSection t={t} tempUnit={tempUnit} onToggleTemp={setTempUnit} />
        <AttractionsSection
          t={t}
          tempUnit={tempUnit}
          onSelectAttraction={setSelectedAttractionId}
        />
        <SurvivalGuideSection t={t} tempUnit={tempUnit} />
        <VisitorInfoSection t={t} />
        <CtaBanner t={t} />
      </main>

      <Footer t={t} />

      <AttractionModal
        t={t}
        attractionId={selectedAttractionId}
        tempUnit={tempUnit}
        onClose={() => setSelectedAttractionId(null)}
      />
    </div>
  );
}
