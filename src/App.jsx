// src/App.jsx    
import Header from "./components/Header";
import Hero from "./sections/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { ThemeProvider } from "./context/ThemeContext";

function AppContent() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <Faq />
                <Contact />
            </main>
            <Footer />
            <FloatingWhatsApp />
        </>
    );
}
function App() {
    return <ThemeProvider><AppContent /></ThemeProvider>;
}
export default App;