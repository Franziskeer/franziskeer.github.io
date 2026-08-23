import { IconoirProvider } from 'iconoir-react'
import DesignSystemShowcase from './components/DesignSystemShowcase'
import {
  HeroSection,
  ScrollContainer,
  TrayectoriaSection,
} from './components'
import LanguageSwitcher from './components/layout/LanguageSwitcher'
import useDocumentLanguage from './hooks/useDocumentLanguage'

function App() {
  useDocumentLanguage()

  return (
    <IconoirProvider iconProps={{ width: 18, height: 18, strokeWidth: 1.75 }}>
      <LanguageSwitcher />
      <ScrollContainer>
        <HeroSection />
        <TrayectoriaSection />
      </ScrollContainer>
      <DesignSystemShowcase />
    </IconoirProvider>
  )
}

export default App
