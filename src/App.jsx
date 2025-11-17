import { BrowserRouter as Router } from 'react-router-dom';
import './App.css';
import AppRoute from './utils/AppRoute';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <AppRoute />
      </div>
    </Router>
  );
};

export default App;