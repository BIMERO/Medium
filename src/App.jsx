import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import SideNews from "./components/SideNews/SideNews";
import Home from "./pages/Home/Home";

function App() {
  return (
    <>
      <Navbar />
      <main className="homeContainer">
        <Home />
        <SideNews />
      </main>
    </>
  );
}

export default App;
