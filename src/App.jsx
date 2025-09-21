import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Default from './pages/Default'
import Orders from './pages/Orders'

export default function App() {

  return (
    <div className="app">
  <div className="main">
    <main className="content" role="main">
      <Routes>
        <Route path="/" element={<Default />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </main>
  </div>
</div>

  )
}
