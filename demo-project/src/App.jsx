import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./page/Home";
import About from "./page/About";
import NotFound from "./page/NotFound";
import Login from "./page/Login";
import Method from "./components/Method";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Method />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
          </Route>
          <Route path="*" element={<NotFound />}/>
          <Route path="login" element={<Login />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
