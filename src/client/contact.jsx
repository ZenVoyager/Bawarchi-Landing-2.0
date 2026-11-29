import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/site.css';
import Contact from '../pages/Contact.jsx';

// The build prerenders this page to HTML; in the browser React hydrates it (in dev it renders).
const root = document.getElementById('root');
const page = <Contact />;
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
