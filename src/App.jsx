import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './Components/Pages/Homepage';
import "./App.css"
import Customization from './Components/Pages/Customisation/Customization';


const App = () => {
  return (
    <div className="background-container">
    <Router>
      <Routes>

        <Route path="/" element={<Homepage />} />
        <Route path="/customization" element={<Customization />} />
  
      </Routes>
    </Router>
     </div>
  );
};

export default App;


