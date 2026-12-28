import { createRoot } from 'react-dom/client';
import Planner from './pages/Planner.jsx';
import { watchSoonLinks } from './lib/toast.js';
import './styles/base.css';
import './styles/planner.css';

watchSoonLinks();
createRoot(document.getElementById('root')).render(<Planner />);
