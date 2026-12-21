// src/App.jsx
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";

function AppContent() {
    return (
        <>
            <Header />
            <main id="home" className="min-h-screen pt-20">
                <section className="min-h-[80vh] flex items-center justify-center">
                    <div className="text-center px-6">
                        <p className="text-red-500 tracking-[5px] mb-4">
                            WELCOME TO MY PORTFOLIO
                        </p>
                        <h1 className="text-5xl md:text-7xl font-bold">
                            SHIVAM <span className="text-red-500">UPADHYAY</span>
                        </h1>
                        <p className="text-[var(--muted)] mt-5 text-lg">
                            Full Stack Developer
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;