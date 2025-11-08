import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Features from './components/Features';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import HowToStart from './components/HowToStart';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <div className="bg-gpe-dark font-sans text-gray-300">
                <Header />
                <main>
                    <Hero />
                    <About />
                    <Products />
                    <Features />
                    <Services />
                    <Testimonial />
                    <HowToStart />
                </main>
                <Footer />
            </div>
        </LanguageProvider>
    );
};

export default App;