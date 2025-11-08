import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const translations = {
  bm: {
    nav: [
      { href: '#about', label: 'Tentang' },
      { href: '#products', label: 'Produk' },
      { href: '#services', label: 'Perkhidmatan' },
      { href: '#testimonials', label: 'Testimoni' },
      { href: '#start', label: 'Cara Mula' },
    ],
    contact: 'Hubungi Kami',
  },
  en: {
    nav: [
      { href: '#about', label: 'About' },
      { href: '#products', label: 'Products' },
      { href: '#services', label: 'Services' },
      { href: '#testimonials', label: 'Testimonials' },
      { href: '#start', label: 'Get Started' },
    ],
    contact: 'Contact Us',
  },
  th: {
    nav: [
      { href: '#about', label: 'เกี่ยวกับ' },
      { href: '#products', label: 'ผลิตภัณฑ์' },
      { href: '#services', label: 'บริการ' },
      { href: '#testimonials', label: 'คำรับรอง' },
      { href: '#start', label: 'เริ่มต้น' },
    ],
    contact: 'ติดต่อเรา',
  },
  id: {
    nav: [
      { href: '#about', label: 'Tentang' },
      { href: '#products', label: 'Produk' },
      { href: '#services', label: 'Layanan' },
      { href: '#testimonials', label: 'Testimonial' },
      { href: '#start', label: 'Mulai' },
    ],
    contact: 'Hubungi Kami',
  },
  ru: {
    nav: [
      { href: '#about', label: 'О нас' },
      { href: '#products', label: 'Продукты' },
      { href: '#services', label: 'Услуги' },
      { href: '#testimonials', label: 'Отзывы' },
      { href: '#start', label: 'Начать' },
    ],
    contact: 'Связаться с нами',
  },
  zh: {
    nav: [
      { href: '#about', label: '关于' },
      { href: '#products', label: '产品' },
      { href: '#services', label: '服务' },
      { href: '#testimonials', label: '推荐' },
      { href: '#start', label: '开始' },
    ],
    contact: '联系我们',
  },
  ja: {
    nav: [
      { href: '#about', label: '概要' },
      { href: '#products', label: '製品' },
      { href: '#services', label: 'サービス' },
      { href: '#testimonials', label: 'お客様の声' },
      { href: '#start', label: '始める' },
    ],
    contact: 'お問い合わせ',
  },
};

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];
  const navLinks = t.nav;

  return (
    <header className="sticky top-0 z-50 bg-gpe-dark/80 backdrop-blur-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src="https://i.imgur.com/8zVzH5x.png" alt="GPE Logo" className="h-10 w-auto" />
            <span className="ml-3 text-2xl font-bold text-gpe-gold font-serif">GPE</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-gray-300 hover:text-gpe-gold transition-colors duration-300">
                  {link.label}
                </a>
              ))}
            </nav>
            <a href="#contact" className="bg-gpe-gold text-gpe-darker font-bold py-2 px-4 rounded-md hover:bg-gpe-gold-dark transition-colors duration-300">
              {t.contact}
            </a>
            <LanguageSwitcher />
          </div>
          <div className="md:hidden flex items-center gap-4">
            <LanguageSwitcher />
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-gpe-gold transition-colors duration-300 py-2">
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="bg-gpe-gold text-gpe-darker font-bold py-2 px-4 rounded-md hover:bg-gpe-gold-dark transition-colors duration-300 text-center mt-2">
                {t.contact}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;