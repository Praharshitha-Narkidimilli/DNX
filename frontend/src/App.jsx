import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import MessagePage from './pages/MessagePage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<MessagePage />} />
          <Route path="/messages" element={<MessagePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
