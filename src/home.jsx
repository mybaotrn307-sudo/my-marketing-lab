import { createRoot } from 'react-dom/client';
import Home from './pages/Home.jsx';
import { watchSoonLinks } from './lib/toast.js';
import './styles/base.css';
import './styles/home.css';

watchSoonLinks();
createRoot(document.getElementById('root')).render(<Home />);
