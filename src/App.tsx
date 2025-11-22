import { Header } from "./components/Header/Header";
import About from "./components/Sections/About/About";
import Contacts from "./components/Sections/Contacts/Contacts";
import Footer from "./components/Sections/Footer/Footer";
import { Hero } from "./components/Sections/Hero/Hero";
import Projects from "./components/Sections/Projects/Projects";
import { ThemeProvider } from "./context/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <div>
        <Header />
        <Hero />
        <About />
        <Projects />
        <Contacts />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
