
import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import './App.css';

const LanguageContext = createContext();

const translations = {
 en: {
 nav: { home: 'Home', about: 'About', services: 'Services', contact: 'Contact', profile: 'Profile', settings: 'Settings' },
 home: {
 title: 'Welcome to Stackly',
 subtitle: 'Your one-stop solution for all digital needs',
 professionalServices: 'Professional Services',
 professionalDesc: 'High-quality web and app development solutions tailored to your needs.',
 expertTeam: 'Expert Team',
 expertDesc: 'Work with experienced developers and designers passionate about their craft.',
 modernTech: 'Modern Technology',
 modernDesc: 'We use cutting-edge tools and frameworks to deliver the best results.',
 },
 about: {
 title: 'About Us',
 description: 'We are a leading digital solutions provider, committed to delivering exceptional web and mobile applications.',
 projectsCompleted: 'Projects Completed',
 teamMembers: 'Team Members',
 happyClients: 'Happy Clients',
 },
 services: {
 title: 'Our Services',
 description: 'Explore our digital services designed to help your business grow.',
 webDev: 'Web Development',
 webDevDesc: 'Custom websites and web applications built with modern technologies.',
 appDev: 'App Development',
 appDevDesc: 'Mobile applications for iOS and Android.',
 uiux: 'UI/UX Design',
 uiuxDesc: 'Beautiful and intuitive user interfaces.',
 webDevDetail: 'We create responsive, secure and scalable web applications.',
 webDevFeatures: [
 'Custom Website Development',
 'E-commerce Solutions',
 'Progressive Web Apps',
 'API Development',
 'CMS Development'
 ],
 appDevDetail: 'We build high performance mobile applications.',
 appDevFeatures: [
 'Native iOS Development',
 'Native Android Development',
 'Cross Platform Apps',
 'App Store Optimization',
 'Maintenance & Support'
 ],
 uiuxDetail: 'We design user-friendly and visually attractive interfaces.',
 uiuxFeatures: [
 'User Research',
 'Wireframing',
 'Visual Design',
 'Usability Testing',
 'Design Systems'
 ],
 },
 contact: {
 title: 'Contact Us',
 description: 'Get in touch with us for support or inquiries.',
 email: 'Email',
 phone: 'Phone',
 address: 'Address',
 },
 profile: {
 title: 'User Profile',
 role: 'Full Stack Developer',
 memberSince: 'Member Since',
 location: 'Location',
 projects: 'Projects',
 completed: '12 Completed',
 },
 settings: {
 title: 'Settings',
 accountSettings: 'Account Settings',
 emailNotifications: 'Email Notifications',
 pushNotifications: 'Push Notifications',
 twoFactor: 'Two-Factor Authentication',
 privacy: 'Privacy',
 profileVisibility: 'Profile Visibility',
 public: 'Public',
 private: 'Private',
 friendsOnly: 'Friends Only',
 showActivity: 'Show Activity Status',
 preferences: 'Preferences',
 language: 'Language',
 theme: 'Theme',
 light: 'Light',
 dark: 'Dark',
 },
 },

 es: {},
 fr: {}
};

// Home Page Component
function Home({ t }) {
 return (
 <div className="page-content">
 <h1>{t.home.title}</h1>
 <p className="subtitle">{t.home.subtitle}</p>
 <div className="feature-grid">
 <div className="feature-card">
 <h3>{t.home.professionalServices}</h3>
 <p>{t.home.professionalDesc}</p>
 </div>
 <div className="feature-card">
 <h3>{t.home.expertTeam}</h3>
 <p>{t.home.expertDesc}</p>
 </div>
 <div className="feature-card">
 <h3>{t.home.modernTech}</h3>
 <p>{t.home.modernDesc}</p>
 </div>
 </div>
 </div>
 );
}

// About Page Component
function About({ t }) {
 return (
 <div className="page-content">
 <h1>{t.about.title}</h1>
 <p className="description">
 {t.about.description}
 </p>
 <div className="stats-grid">
 <div className="stat-item">
 <span className="stat-number">500+</span>
 <span className="stat-label">{t.about.projectsCompleted}</span>
 </div>
 <div className="stat-item">
 <span className="stat-number">50+</span>
 <span className="stat-label">{t.about.teamMembers}</span>
 </div>
 <div className="stat-item">
 <span className="stat-number">1000+</span>
 <span className="stat-label">{t.about.happyClients}</span>
 </div>
 </div>
 </div>
 );
}

// Services Page Component (Parent with Nested Routes)
function Services({ t }) {
 return (
 <div className="page-content">
 <h1>{t.services.title}</h1>
 <p className="description">
 {t.services.description}
 </p>
 <div className="services-links">
 <Link to="web-development" className="service-link-card">
 <h3>{t.services.webDev}</h3>
 <p>{t.services.webDevDesc}</p>
 </Link>
 <Link to="app-development" className="service-link-card">
 <h3>{t.services.appDev}</h3>
 <p>{t.services.appDevDesc}</p>
 </Link>
 <Link to="ui-ux-design" className="service-link-card">
 <h3>{t.services.uiux}</h3>
 <p>{t.services.uiuxDesc}</p>
 </Link>
 </div>
 <div className="nested-outlet">
 <Outlet />
 </div>
 </div>
 );
}

// Web Development Nested Route Component
function WebDevelopment() {
 const t = useContext(LanguageContext);
 return (
 <div className="nested-service">
 <h2>{t.services.webDev}</h2>
 <p>{t.services.webDevDetail}</p>
 <ul className="service-features">
 {t.services.webDevFeatures.map((feature, i) => (
 <li key={i}>{feature}</li>
 ))}
 </ul>
 </div>
 );
}

// App Development Nested Route Component
function AppDevelopment() {
 const t = useContext(LanguageContext);
 return (
 <div className="nested-service">
 <h2>{t.services.appDev}</h2>
 <p>{t.services.appDevDetail}</p>
 <ul className="service-features">
 {t.services.appDevFeatures.map((feature, i) => (
 <li key={i}>{feature}</li>
 ))}
 </ul>
 </div>
 );
}

// UI/UX Design Nested Route Component
function UIUXDesign() {
 const t = useContext(LanguageContext);
 return (
 <div className="nested-service">
 <h2>{t.services.uiux}</h2>
 <p>{t.services.uiuxDetail}</p>
 <ul className="service-features">
 {t.services.uiuxFeatures.map((feature, i) => (
 <li key={i}>{feature}</li>
 ))}
 </ul>
 </div>
 );
}

// Contact Page Component
function Contact({ t }) {
 return (
 <div className="page-content">
 <h1>{t.contact.title}</h1>
 <p className="description">
 {t.contact.description}
 </p>
 <div className="contact-grid">
 <div className="contact-card">
 <h3>{t.contact.email}</h3>
 <p>KSharathKumar@thestackly.com</p>
 </div>
 <div className="contact-card">
 <h3>{t.contact.phone}</h3>
 <p>+91 9381515483</p>
 </div>
 <div className="contact-card">
 <h3>{t.contact.address}</h3>
 <p>1-1,Ananthapuram(v),gadwal(M),Jogulamba Gadwal(dist)</p>
 </div>
 </div>
 </div>
 );
}

// Profile Page Component
function Profile({ t }) {
 return (
 <div className="page-content">
 <h1>{t.profile.title}</h1>
 <div className="profile-card">
 <div className="profile-avatar">
 <span>SK</span>
 </div>
 <div className="profile-info">
 <h2>K SHARATHKUMAR</h2>
 <p className="profile-email">KSharathKumar@thestackly.com</p>
 <p className="profile-role">{t.profile.role}</p>
 </div>
 </div>
 <div className="profile-details">
 <div className="detail-item">
 <span className="detail-label">{t.profile.memberSince}</span>
 <span className="detail-value">January 2026</span>
 </div>
 <div className="detail-item">
 <span className="detail-label">{t.profile.location}</span>
 <span className="detail-value">Jogulamba, India</span>
 </div>
 <div className="detail-item">
 <span className="detail-label">{t.profile.projects}</span>
 <span className="detail-value">{t.profile.completed}</span>
 </div>
 </div>
 </div>
 );
}

// Settings Page Component
function Settings({ theme, setTheme, language, setLanguage, t }) {
 const handleThemeChange = (e) => {
 const newTheme = e.target.value;
 setTheme(newTheme);
 localStorage.setItem('app-theme', newTheme);
 };

 const handleLanguageChange = (e) => {
 const newLanguage = e.target.value;
 setLanguage(newLanguage);
 localStorage.setItem('app-language', newLanguage);
 };

 return (
 <div className="page-content">
 <h1>{t.settings.title}</h1>
 <div className="settings-sections">
 <div className="settings-section">
 <h3>{t.settings.accountSettings}</h3>
 <div className="setting-item">
 <label>{t.settings.emailNotifications}</label>
 <input type="checkbox" defaultChecked />
 </div>
 <div className="setting-item">
 <label>{t.settings.pushNotifications}</label>
 <input type="checkbox" />
 </div>
 <div className="setting-item">
 <label>{t.settings.twoFactor}</label>
 <input type="checkbox" defaultChecked />
 </div>
 </div>
 <div className="settings-section">
 <h3>{t.settings.privacy}</h3>
 <div className="setting-item">
 <label>{t.settings.profileVisibility}</label>
 <select defaultValue="public">
 <option value="public">{t.settings.public}</option>
 <option value="private">{t.settings.private}</option>
 <option value="friends">{t.settings.friendsOnly}</option>
 </select>
 </div>
 <div className="setting-item">
 <label>{t.settings.showActivity}</label>
 <input type="checkbox" defaultChecked />
 </div>
 </div>
 <div className="settings-section">
 <h3>{t.settings.preferences}</h3>
 <div className="setting-item">
 <label>{t.settings.language}</label>
 <select value={language} onChange={handleLanguageChange}>
 <option value="en">English</option>
 <option value="es">Español</option>
 <option value="fr">Français</option>
 </select>
 </div>
 <div className="setting-item">
 <label>{t.settings.theme}</label>
 <select value={theme} onChange={handleThemeChange}>
 <option value="light">{t.settings.light}</option>
 <option value="dark">{t.settings.dark}</option>
 </select>
 </div>
 </div>
 </div>
 </div>
 );
}

// Main App Component with Routing
function App() {
 const [theme, setTheme] = useState(() => {
 return localStorage.getItem('app-theme') || 'light';
 });

 const [language, setLanguage] = useState(() => {
 const saved = localStorage.getItem('app-language');
 return saved && translations[saved] ? saved : 'en';
 });

 const t = translations[language] || translations.en;

 useEffect(() => {
 document.documentElement.setAttribute('data-theme', theme);
 }, [theme]);

 useEffect(() => {
 document.documentElement.setAttribute('lang', language);
 }, [language]);

 return (
 <LanguageContext.Provider value={t}>
 <BrowserRouter>
 <div className={`app ${theme}`}>
 <nav className="navbar">
 <div className="nav-brand">
 <span className="brand-text">STACKLY</span>
 </div>
 <ul className="nav-menu">
 <li><Link to="/">{t.nav.home}</Link></li>
 <li><Link to="/about">{t.nav.about}</Link></li>
 <li><Link to="/services">{t.nav.services}</Link></li>
 <li><Link to="/contact">{t.nav.contact}</Link></li>
 <li><Link to="/profile">{t.nav.profile}</Link></li>
 <li><Link to="/settings">{t.nav.settings}</Link></li>
 </ul>
 </nav>

 <main className="main-content">
 <Routes>
 <Route path="/" element={<Home t={t} />} />
 <Route path="/about" element={<About t={t} />} />
 <Route path="/services" element={<Services t={t} />}>
 <Route path="web-development" element={<WebDevelopment />} />
 <Route path="app-development" element={<AppDevelopment />} />
 <Route path="ui-ux-design" element={<UIUXDesign />} />
 </Route>
 <Route path="/contact" element={<Contact t={t} />} />
 <Route path="/profile" element={<Profile t={t} />} />
 <Route path="/settings" element={<Settings theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage} t={t} />} />
 </Routes>
 </main>
 </div>
 </BrowserRouter>
 </LanguageContext.Provider>
 );
}

export default App;