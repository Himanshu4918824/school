import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./components/admin/homepage/Homepage";
import About from "./components/admin/folder/About";
import Contact from "./components/admin/folder/Contact";
import Disclosure from "./components/admin/folder/Disclosure";
import Facilities from "./components/admin/folder/Facilities";
import Gallery from "./components/admin/folder/Gallery";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route element={<Homepage/>} path="/"></Route>
          <Route element={<About/>} path="/about"></Route>
          <Route element={<Contact/>} path="/contact"></Route>
          <Route element={<Disclosure/>} path="/dis"></Route>
          <Route element={<Facilities/>} path="/fac"></Route>
          <Route element={<Gallery/>} path="/gallery"></Route>
          
        </Routes>
      </Router>
     
    </div>
  );
}

export default App;
