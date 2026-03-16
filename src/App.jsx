import { useEffect } from "react";
import Home from "./pages/Home";
import "./App.css";

function App() {

  useEffect(() => {

    const handleMouseMove = (e) => {
      document.body.style.setProperty("--x", e.clientX + "px");
      document.body.style.setProperty("--y", e.clientY + "px");
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };

  }, []);

  return (
    <div className="App">

      <section id="home">
        <Home />
      </section>

    </div>
  );
}

export default App;