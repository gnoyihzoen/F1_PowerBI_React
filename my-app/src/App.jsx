import logo from './utils/f1_logo.png';
import './css/App.css';
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DriverPage from "./pages/DriverPage";
import Navbar from './components/Navbar';
import ConstructorPage from './pages/ConstructorPage';


function HomePage() {
  const navigate = useNavigate();

  return (
    <iframe
      title="Formula1 Dashboard"
      width="100%"
      height="650"
      src="https://app.powerbi.com/reportEmbed?reportId=7d7ddeff-de01-4967-97a9-cc7d930d4186&autoAuth=true&ctid=64991f7f-44d6-4d8c-9cd4-7862e8cb94c6"
      frameBorder="0"
      allowFullScreen={true}
    ></iframe>
  );
}

function AboutPage() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

        <h1 className="App-title">75 Years of Formula 1</h1>
        <p className="App-description">
          Since its first World Championship race in 1950, Formula 1 has evolved
          into the pinnacle of motorsport—where cutting-edge technology,
          incredible driver skill, and global passion collide. Over 75 years,
          F1 has pushed the limits of speed, safety, and innovation, inspiring
          generations of fans and shaping the future of automotive engineering.
        </p>
      </header>
    </div>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* ✅ navbar is OUTSIDE Routes so it appears on every page */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/driver" element={<DriverPage />} />
          <Route path="/constructor" element={<ConstructorPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

