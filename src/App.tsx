import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BouncerGate } from './components/BouncerGate';
import { FloatingMascot } from './components/FloatingMascot';
import { Navbar } from './components/Navbar';
import { TakeoverOverlay } from './components/TakeoverOverlay';
import { ToastContainer } from './components/ToastContainer';
import { HouseProvider, useHouse } from './context/HouseContext';
import { BlackjackPage } from './pages/BlackjackPage';
import { CasinoFloorPage } from './pages/CasinoFloorPage';
import { ComingSoonGamePage } from './pages/ComingSoonGamePage';
import { EnterPage } from './pages/EnterPage';
import { FeedbackLedgerPage } from './pages/FeedbackLedgerPage';
import { HireOrFirePage } from './pages/HireOrFirePage';
import { HousePulsePage } from './pages/HousePulsePage';
import { LandingPage } from './pages/LandingPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { RoastFormPage } from './pages/RoastFormPage';
import { RoulettePage } from './pages/RoulettePage';

const AppShell: React.FC = () => {
  const { bouncerUnlocked, takeoverPhase } = useHouse();

  const takeoverClass =
    takeoverPhase === 'BREAKING'
      ? 'takeover-breaking'
      : takeoverPhase === 'TAKEN_OVER'
      ? 'takeover-taken'
      : takeoverPhase === 'RESTORING'
      ? 'takeover-restoring'
      : '';

  return (
    <div className={`app-root ${takeoverClass}`}>
      {!bouncerUnlocked ? (
        <BouncerGate />
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/enter" element={<EnterPage />} />
            <Route path="/signup" element={<EnterPage />} />
            <Route path="/casino" element={<CasinoFloorPage />} />
            <Route path="/games/roulette" element={<RoulettePage />} />
            <Route path="/games/blackjack" element={<BlackjackPage />} />
            <Route path="/games/poker" element={<ComingSoonGamePage gameType="poker" />} />
            <Route path="/games/baccarat" element={<ComingSoonGamePage gameType="baccarat" />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/house-pulse" element={<HousePulsePage />} />
            <Route path="/hire-or-fire" element={<HireOrFirePage />} />
            <Route path="/feedback" element={<FeedbackLedgerPage />} />
            <Route path="/roast-form" element={<RoastFormPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <FloatingMascot />
          <TakeoverOverlay />
          <ToastContainer />
        </>
      )}
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <HouseProvider>
        <AppShell />
      </HouseProvider>
    </BrowserRouter>
  );
}

export default App;
