import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { AppGuide } from './pages/AppGuide'
import { ThemeGuide } from './pages/ThemeGuide'
import { Layout } from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apps/*" element={<AppGuide />} />
        <Route path="/themes/*" element={<ThemeGuide />} />
      </Routes>
    </Layout>
  )
}

export default App

