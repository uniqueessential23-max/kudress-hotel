import './style.css';
import { Home } from './components/Home.js';
import { Admin } from './components/Admin.js';
import { applyCMSData } from './cms.js';

const app = document.querySelector('#app');

function render() {
  const path = window.location.hash || '#/';
  
  if (path === '#/admin') {
    app.innerHTML = Admin();
  } else {
    app.innerHTML = Home();
  }
  
  // Re-apply CMS dynamic content after rendering
  applyCMSData();
}

window.addEventListener('hashchange', render);

// Initial render
render();
