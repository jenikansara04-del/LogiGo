import { MotionConfig } from 'framer-motion'
import ActionProvider from './components/ActionProvider.jsx'
import LandingPage from './pages/LandingPage.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ActionProvider>
        <LandingPage />
      </ActionProvider>
    </MotionConfig>
  )
}
