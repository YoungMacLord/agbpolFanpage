import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./assets/Navbar";
import Home from "./pages/Home";
//import About from "./pages/About";
//import Albums from "./pages/Albums";
//import Blog from "./pages/Blog";
//import Support from "./pages/Support";

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
