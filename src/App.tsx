import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { GoogleMapView } from './components/GoogleMapView';
import { FavoritesView } from './components/FavoritesView';
import { ProfileView } from './components/ProfileView';
import { BusinessProfileView } from './components/BusinessProfileView';
import { AddBusinessView } from './components/AddBusinessView';
import { AdminConsoleView } from './components/AdminConsoleView';
import { MvGoView } from './components/MvGoView';
import { TripPlannerView } from './components/TripPlannerView';
import { RentalsView } from './components/RentalsView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#0F172A] font-['Plus_Jakarta_Sans']">
      <Header />
      <div className="pt-2">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'explore' && <ExploreView />}
        {activeTab === 'map' && <GoogleMapView />}
        {activeTab === 'favorites' && <FavoritesView />}
        {activeTab === 'profile' && <ProfileView />}
        {activeTab === 'business-detail' && <BusinessProfileView />}
        {activeTab === 'add-business' && <AddBusinessView />}
        {activeTab === 'admin' && <AdminConsoleView />}
        {activeTab === 'mv-go' && <MvGoView />}
        {activeTab === 'trip-planner' && <TripPlannerView />}
        {activeTab === 'rentals' && <RentalsView />}
      </div>
      <BottomNav />
    </main>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
