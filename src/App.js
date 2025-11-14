import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './common/Navbar/Navbar';

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/"></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
