import React, { useState, useEffect } from 'react';
import { Campus, MealDrop, Order, UserProfile } from './types';
import {
  getStoredCampus,
  setStoredCampus,
  getStoredMealDrops,
  saveStoredMealDrops,
  getStoredOrders,
  saveStoredOrders,
  getStoredUserProfile,
  saveStoredUserProfile,
  resetDemoData,
} from './utils/storage';

import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { LandingPage } from './components/LandingPage';
import { ExploreDrops } from './components/ExploreDrops';
import { MealDetailModal } from './components/MealDetailModal';
import { GroupOrderTracker } from './components/GroupOrderTracker';
import { PickupTicket } from './components/PickupTicket';
import { CampusPickupMap } from './components/CampusPickupMap';
import { MyOrders } from './components/MyOrders';
import { StudentRewards } from './components/StudentRewards';
import { DropCreator } from './components/DropCreator';
import { AdminDashboard } from './components/AdminDashboard';
import { SmartRecommender } from './components/SmartRecommender';
import { BusinessImpact } from './components/BusinessImpact';
import { Footer } from './components/Footer';
import { FirstVisitSpotlightV2 } from './components/v2/FirstVisitSpotlightV2';
import { FloatingCLogo } from './components/FloatingCLogo';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCampus, setSelectedCampus] = useState<Campus>(getStoredCampus());
  const [mealDrops, setMealDrops] = useState<MealDrop[]>(getStoredMealDrops());
  const [orders, setOrders] = useState<Order[]>(getStoredOrders());
  const [userProfile, setUserProfile] = useState<UserProfile>(getStoredUserProfile());

  const [selectedMealForModal, setSelectedMealForModal] = useState<MealDrop | null>(null);
  const [activeTrackerState, setActiveTrackerState] = useState<{ order: Order; drop: MealDrop } | null>(null);
  const [ticketOrder, setTicketOrder] = useState<Order | null>(null);
  const [showRecommender, setShowRecommender] = useState<boolean>(false);
  const [campusModalTrigger, setCampusModalTrigger] = useState<number>(0);

  // Sync with localStorage
  useEffect(() => {
    setStoredCampus(selectedCampus);
  }, [selectedCampus]);

  useEffect(() => {
    saveStoredMealDrops(mealDrops);
  }, [mealDrops]);

  useEffect(() => {
    saveStoredOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveStoredUserProfile(userProfile);
  }, [userProfile]);

  const handleJoinDropSuccess = (newOrder: Order, updatedDrop: MealDrop, updatedProfile: UserProfile) => {
    setOrders([newOrder, ...orders]);
    setMealDrops(mealDrops.map((d) => (d.id === updatedDrop.id ? updatedDrop : d)));
    setUserProfile(updatedProfile);
    setSelectedMealForModal(null);
    setActiveTrackerState({ order: newOrder, drop: updatedDrop });
    setActiveTab('tracker');
  };

  const handleAddMealDrop = (newDrop: MealDrop) => {
    setMealDrops([newDrop, ...mealDrops]);
  };

  const handleDeleteDrop = (id: string) => {
    setMealDrops(mealDrops.filter((d) => d.id !== id));
  };

  const handleResetDemo = () => {
    resetDemoData();
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-gray-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
        userProfile={userProfile}
        onResetDemo={handleResetDemo}
        campusModalTrigger={campusModalTrigger}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            setActiveTab={setActiveTab}
            selectedCampus={selectedCampus}
            onSelectCampus={() => {
              setCampusModalTrigger((count) => count + 1);
            }}
            mealDrops={mealDrops}
            onSelectDrop={(drop) => setSelectedMealForModal(drop)}
            userProfile={userProfile}
            onOpenRecommender={() => setShowRecommender(true)}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreDrops
            mealDrops={mealDrops}
            selectedCampus={selectedCampus}
            onSelectDrop={(drop) => setSelectedMealForModal(drop)}
            onOpenRecommender={() => setShowRecommender(true)}
          />
        )}

        {activeTab === 'orders' && (
          <MyOrders
            orders={orders}
            mealDrops={mealDrops}
            onSelectTrack={(order, drop) => {
              setActiveTrackerState({ order, drop });
              setActiveTab('tracker');
            }}
            onViewTicket={(order) => {
              setTicketOrder(order);
              setActiveTab('ticket');
            }}
            onExploreMore={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'rewards' && (
          <StudentRewards
            userProfile={userProfile}
          />
        )}

        {activeTab === 'creator' && (
          <DropCreator
            selectedCampus={selectedCampus}
            onAddDrop={handleAddMealDrop}
            onNavigateExplore={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            mealDrops={mealDrops}
            onDeleteDrop={handleDeleteDrop}
            onNavigateCreate={() => setActiveTab('creator')}
          />
        )}

        {activeTab === 'impact' && (
          <BusinessImpact />
        )}

        {activeTab === 'tracker' && activeTrackerState && (
          <GroupOrderTracker
            activeOrder={activeTrackerState.order}
            drop={activeTrackerState.drop}
            onViewTicket={() => {
              setTicketOrder(activeTrackerState.order);
              setActiveTab('ticket');
            }}
          />
        )}

        {activeTab === 'ticket' && ticketOrder && (
          <PickupTicket
            order={ticketOrder}
            selectedCampus={selectedCampus}
            drop={mealDrops.find((d) => d.id === ticketOrder.dropId)}
            onBack={() => setActiveTab('orders')}
            onViewMap={() => setActiveTab('campus-map')}
          />
        )}

        {activeTab === 'campus-map' && (
          <CampusPickupMap
            onBack={() => setActiveTab('ticket')}
            onViewTicket={(order) => {
              setTicketOrder(order);
              setActiveTab('ticket');
            }}
          />
        )}
      </main>

      {/* Meal Detail Modal */}
      {selectedMealForModal && (
        <MealDetailModal
          drop={selectedMealForModal}
          onClose={() => setSelectedMealForModal(null)}
          onJoinDrop={handleJoinDropSuccess}
          userProfile={userProfile}
        />
      )}

      {/* Smart Recommender Modal */}
      {showRecommender && (
        <SmartRecommender
          mealDrops={mealDrops}
          onSelectDrop={(drop) => setSelectedMealForModal(drop)}
          onClose={() => setShowRecommender(false)}
        />
      )}

      {/* Footer */}
      <Footer
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
      />

      {/* First-Visit Spotlight & Floating Pill */}
      <FirstVisitSpotlightV2
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
        activeTab={activeTab}
      />

      {/* Floating Interactive C Logo */}
      <FloatingCLogo />

    </div>
  );
}
