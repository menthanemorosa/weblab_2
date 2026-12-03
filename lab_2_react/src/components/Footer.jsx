import { useEffect, useState } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState({ agent: '', platform: '' });

  useEffect(() => {
    // Зчитуємо дані
    const info = {
      agent: navigator.userAgent,
      platform: navigator.platform
    };
    // Зберігаємо в localStorage
    localStorage.setItem('sysInfo', JSON.stringify(info));

    // Отримуємо та встановлюємо в стан
    const storedInfo = JSON.parse(localStorage.getItem('sysInfo'));
    if (storedInfo) {
      setSysInfo(storedInfo);
    }
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-400 py-6 px-4 text-center mt-auto">
      <p className="text-sm">
        &copy; 2026 Vladyslav. System: {sysInfo.platform} | Browser: {sysInfo.agent}
      </p>
    </footer>
  );
}

export default Footer;
