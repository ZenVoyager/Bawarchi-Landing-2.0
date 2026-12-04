import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/site.css';
import Solution from '../pages/Solution.jsx';

// The build prerenders this page to HTML; in the browser React hydrates it (in dev it renders).
const page = <Solution slug="restaurant-management-software" />;
const root = document.getElementById('root');
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
