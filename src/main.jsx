import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import './styles/main.css';
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><Home /></MotionConfig>);
