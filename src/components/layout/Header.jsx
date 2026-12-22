import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Menu, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CV_URL } from '../../data/site';

const Header = () => {
    const { t, language, toggleLanguage } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    /* El orden es el del recorrido real de la página: about → skills → projects → contact.
       Habilidades tiene acceso propio porque es la sección que un reclutador abre primero y
       antes sólo se alcanzaba scrolleando. */
    const navLinks = [
        { name: t.nav.about, href: "#about" },
        { name: t.nav.skills, href: "#skills" },
        { name: t.nav.projects, href: "#projects" },
        { name: t.nav.contact, href: "#contact" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Daniel DLRT
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href={CV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-secondary transition-colors"
                        title={t.nav.cv}
                    >
                        <FileText size={16} />
                        {t.nav.cv}
                    </a>

                    <div className="h-4 w-[1px] bg-white/20"></div>

                    <button
                        onClick={toggleLanguage}
                        aria-label={`Cambiar idioma a ${t.nav.switchTo}`}
                        className="text-xs font-semibold px-3 py-1 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-text hover:text-primary"
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium text-text-muted hover:text-primary"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href={CV_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-base font-medium text-text-muted hover:text-secondary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <FileText size={18} />
                                {t.nav.cv}
                            </a>
                            <hr className="border-white/10" />
                            <button
                                onClick={() => {
                                    toggleLanguage();
                                    setIsMenuOpen(false);
                                }}
                                className="text-sm font-semibold text-left text-text-muted hover:text-primary"
                            >
                                {t.nav.switchTo}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
