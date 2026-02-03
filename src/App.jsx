import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppLayout from './components/layout/AppLayout'
import Header from './components/layout/Header'
import StatsGrid from './components/dashboard/StatsGrid'



export default function App() {
  return (
    <AppLayout>
      <Header />
      <StatsGrid />
    </AppLayout>
  );
}

