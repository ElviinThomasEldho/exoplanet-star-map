import React, { useState } from 'react'
import ExoplanetSelector from './components/ExoplanetSelector'
import StarMap from './components/StarMap'
import ConstellationDrawer from './components/ConstellationDrawer'
import ControlPanel from './components/ControlPanel'
import './App.css'

export default function App() {
  const [selectedExoplanet, setSelectedExoplanet] = useState(null)
  const [starData, setStarData] = useState([])
  const [constellations, setConstellations] = useState([])
  const [overlays, setOverlays] = useState({ ecliptic: false, galacticGrid: false })

  const handleExoplanetSelect = (exoplanet) => {
    setSelectedExoplanet(exoplanet)
    // Fetch star data based on the selected exoplanet
    // This is where you'd integrate with your star catalog API
    const fetchedStarData = fetchStarData(exoplanet)
    setStarData(fetchedStarData)
  }

  const handleConstellationDraw = (newConstellation) => {
    setConstellations([...constellations, newConstellation])
  }

  const handleOverlayToggle = (overlay) => {
    setOverlays({ ...overlays, [overlay]: !overlays[overlay] })
  }

  return (
    <div className="App">
      <h1>Exoplanet Sky Viewer</h1>
      <ExoplanetSelector onSelect={handleExoplanetSelect} />
      <div className="viewer-container">
        <StarMap 
          starData={starData} 
          constellations={constellations} 
          overlays={overlays}
        />
        <ConstellationDrawer onDraw={handleConstellationDraw} />
      </div>
      <ControlPanel 
        overlays={overlays} 
        onOverlayToggle={handleOverlayToggle}
      />
    </div>
  )
}

// Mock function to fetch star data
function fetchStarData(exoplanet) {
  // This would be replaced with actual API call to your star catalog
  return [
    { id: 1, x: Math.random(), y: Math.random(), z: Math.random(), magnitude: Math.random() * 5 },
    { id: 2, x: Math.random(), y: Math.random(), z: Math.random(), magnitude: Math.random() * 5 },
    // ... more stars
  ]
}