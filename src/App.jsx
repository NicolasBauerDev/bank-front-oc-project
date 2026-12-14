import { Routes, Route } from "react-router";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<span>Home</span>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
