import { Routes, Route } from "react-router";
import Header from "./components/Header/Header.jsx";
function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<span>Home</span>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
