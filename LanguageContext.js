import React, { createContext, useContext, useMemo, useState } from 'react';

const strings = {
  en: {
    appName: 'Inzira',
    logbook: 'Trip history',
    expense: 'Expenses',
    toggleAutomatic: 'Automatic trip log',
    createManual: 'New trip entry',
    viewEdit: 'View/edit entries',
    report: 'Trip report',
    settings: 'Settings',
    addBusinessTrip: 'Add business trip',
    from: 'From',
    to: 'To',
    distance: 'Distance',
    time: 'Time',
    addTrip: 'Add trip',
    tripAdded: 'Trip saved',
    tripAddedMsg: 'Manual trip entry added.',
    permissionDenied: 'Location permission denied',
    language: 'Language',
  },
  rw: {
    appName: 'Inzira',
    logbook: 'Amateka y\'inzira',
    expense: 'Ibyakoreshejwe',
    toggleAutomatic: 'Igitabo cy\'amateka byikora',
    createManual: 'Ongeraho igitabo cy\'amateka',
    viewEdit: 'Reba no hindura amateka',
    report: 'Raporo y\'amateka',
    settings: 'Igenamiterere',
    addBusinessTrip: 'Ongeraho inzira y\'ubucuruzi',
    from: 'Kuva',
    to: 'Kuri',
    distance: 'Igipimo',
    time: 'Igihe',
    addTrip: 'Ongeraho',
    tripAdded: 'Inzira yamaze kwinjira',
    tripAddedMsg: 'Igiti cy\'amateka cyongewe neza.',
    permissionDenied: 'Kwemeza aho uri ntibyemejwe',
    language: 'Ururimi',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const value = useMemo(() => ({
    lang,
    setLang,
    toggle: () => setLang((l) => (l === 'en' ? 'rw' : 'en')),
    t: (key) => strings[lang]?.[key] ?? strings.en[key] ?? key,
  }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
