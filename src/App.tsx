import { IconoirProvider } from "iconoir-react";
import CareerSection from "./components/career/CareerSection";
import DesignSystemShowcase from "./components/DesignSystemShowcase";
import HeroSection from "./components/hero/HeroSection";
import LanguageSwitcher from "./components/layout/LanguageSwitcher";
import ScrollContainer from "./components/layout/ScrollContainer";
import useDocumentLanguage from "./hooks/useDocumentLanguage";

function App() {
  useDocumentLanguage();

  return (
    <IconoirProvider iconProps={{ width: 18, height: 18, strokeWidth: 1.75 }}>
      <LanguageSwitcher />
      <ScrollContainer>
        <HeroSection />
        <CareerSection />
      </ScrollContainer>
      <DesignSystemShowcase />
    </IconoirProvider>
  );
}

export default App;
