import { HashRouter } from 'react-router-dom';
import AppRoutes from './routes/approutes';
import './App.css';

function App() {
  return (
    <div className="app-root">
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </div>
  );
}

export default App;
