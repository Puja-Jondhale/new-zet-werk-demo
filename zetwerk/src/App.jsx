import { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import StatsSection from './components/StatSection'
import Verticals from './components/Verticals'
import Clients from './components/Clients'
import Advantage from './components/Advantage'
import GlobalFootprint from './components/GlobalFootprint'
import SuppliersSection from './components/SuppliersSection'
import ZetwerkOS from './components/ZetwerkOS'
import Board from './components/Board'
import Leadership from './components/Leadership'
import InvestorsSection from './components/InvestorsSection'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header/>
      <Home/>
      <About/>
      <StatsSection/>
      <Verticals/>
      <Clients/>
      <Advantage/>
      <GlobalFootprint/>
      <SuppliersSection/>
      <ZetwerkOS/>
      <Board/>
      <Leadership/>
      <InvestorsSection/>
      <Footer/>
    </>
  )
}

export default App
