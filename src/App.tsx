import { IconoirProvider } from 'iconoir-react'
import DesignSystemShowcase from './components/DesignSystemShowcase'
import {
  HeroSection,
  ScrollContainer,
  TrayectoriaSection,
} from './components'

function App() {
  return (
    <IconoirProvider iconProps={{ width: 18, height: 18, strokeWidth: 1.75 }}>
      <ScrollContainer>
        <HeroSection />
        <TrayectoriaSection />
      </ScrollContainer>
      <DesignSystemShowcase />
    </IconoirProvider>
  )
}

export default App
