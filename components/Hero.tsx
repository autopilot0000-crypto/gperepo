import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const translations = {
  bm: {
    title: "Automated Trading Revolution — <br /> Powered by GPE Technology",
    subtitle: "Robot trading generasi baru dengan AI + strategi profesional. Direka untuk bantu trader capai konsistensi tanpa emosi.",
    join: "JOIN CHANNEL",
    register: "DAFTAR SEKARANG"
  },
  en: {
    title: "Automated Trading Revolution — <br /> Powered by GPE Technology",
    subtitle: "New generation trading robot with AI + professional strategies. Designed to help traders achieve consistency without emotion.",
    join: "JOIN CHANNEL",
    register: "REGISTER NOW"
  },
  th: {
    title: "การปฏิวัติการซื้อขายอัตโนมัติ — <br /> ขับเคลื่อนโดยเทคโนโลยี GPE",
    subtitle: "หุ่นยนต์ซื้อขายรุ่นใหม่พร้อม AI + กลยุทธ์ระดับมืออาชีพ ออกแบบมาเพื่อช่วยให้ผู้ค้าบรรลุความสม่ำเสมอโดยปราศจากอารมณ์",
    join: "เข้าร่วมกลุ่ม ",
    register: "ลงทะเบียนตอนนี้"
  },
  id: {
    title: "Revolusi Perdagangan Otomatis — <br /> Didukung oleh Teknologi GPE",
    subtitle: "Robot trading generasi baru dengan AI + strategi profesional. Dirancang untuk membantu trader mencapai konsistensi tanpa emosi.",
    join: "GABUNG CHANNEL",
    register: "DAFTAR SEKARANG"
  },
  ru: {
    title: "Революция в автоматической торговле — <br /> на базе технологии GPE",
    subtitle: "Торговый робот нового поколения с ИИ + профессиональными стратегиями. Разработан, чтобы помочь трейдерам достичь стабильности без эмоций.",
    join: "ПРИСОЕДИНИТЬСЯ К ГРУППЕ ",
    register: "ЗАРЕГИСТРИРОВАТЬСЯ СЕЙЧАС"
  },
  zh: {
    title: "自动交易革命 — <br /> 由 GPE 技术驱动",
    subtitle: "新一代交易机器人，结合人工智能与专业策略。旨在帮助交易者实现无情绪的稳定交易。",
    join: "加入泰坦群组",
    register: "立即注册"
  },
  ja: {
    title: "自動取引革命 — <br /> GPEテクノロジー搭載",
    subtitle: "AIとプロの戦略を備えた新世代の取引ロボット。トレーダーが感情なしで一貫性を達成するのを助けるように設計されています。",
    join: "タイタングループに参加",
    register: "今すぐ登録"
  }
};

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="relative bg-gpe-darker py-24 sm:py-32 lg:py-40">
       <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: "url('https://i.imgur.com/u1sP4tT.png')"}}></div>
       <div className="absolute inset-0 bg-gradient-to-t from-gpe-dark via-transparent to-gpe-dark"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gpe-gold leading-tight"
            dangerouslySetInnerHTML={{ __html: t.title }}
        ></h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
          {t.subtitle}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#products" className="w-full sm:w-auto bg-gpe-gold text-gpe-darker font-bold py-3 px-8 rounded-md hover:bg-gpe-gold-dark transition-transform duration-300 transform hover:scale-105">
            {t.join}
          </a>
          <a href="#start" className="w-full sm:w-auto bg-transparent border-2 border-gpe-gold text-gpe-gold font-bold py-3 px-8 rounded-md hover:bg-gpe-gold hover:text-gpe-darker transition-colors duration-300">
            {t.register}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;