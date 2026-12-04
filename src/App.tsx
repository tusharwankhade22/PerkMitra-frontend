import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';
import { SplashIntro } from './components/layout/SplashIntro';

export function App() {
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    // Show splash entry animation when user visits the site fresh in this session
    const seen = sessionStorage.getItem('perkmitra_splash_seen');
    return !seen;
  });

  const handleSplashDone = () => {
    sessionStorage.setItem('perkmitra_splash_seen', '1');
    setShowSplash(false);
  };

  return (
    <BrowserRouter>
      <AuthProvider>
        {showSplash && <SplashIntro onComplete={handleSplashDone} />}
        <AppRoutes onReplayIntro={() => setShowSplash(true)} />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
