import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loginpage from "./Loginpage";
import Homepage from "./Homepage";
import Registerpage from "./Registerpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;