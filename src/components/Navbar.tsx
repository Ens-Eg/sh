"use client";
import { useEffect  } from "react";
import Logo from "@/assets/logo.png";
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const { t, i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === "en" ? "ar" : "en";
        i18n.changeLanguage(newLang);
        document.documentElement.lang = newLang;
        document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
      };
      useEffect(() => {
        document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
      }, [i18n.language]);

  return (
    <nav className="nav"><div className="logoz">
      {/* Logo */}
      <a href="/">
        <img src={Logo} alt="ENS Logo" width={80} height={80} />
      </a></div>
<div className="lang">
      {/* Language Switcher */}
      <button className="lang-toggle" onClick={toggleLanguage}>
      {i18n.language === "en" ? "AR" : "EN"}
      </button></div>
    </nav>
  );
};

export default Navbar;
