import { getPage, getModal } from './fetch.js';
import { asideClose } from './aside.js';


const setupInteractions = () =>
{
    document.querySelector('body')?.addEventListener('click', e =>
    {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const { action } = btn.dataset;
        const file  = btn.href.split('#')[1];
        asideClose();
        if (action === 'content')
        {
            location.hash = '#' + file;
            getPage(file+'.html', action, file.charAt(0).toUpperCase() + file.slice(1));
        }
        if (action === 'modal') getModal(file+'.html');
        if (action === 'outer')
        {
            btn.setAttribute('target','_blank');
            btn.setAttribute('rel','noopener noreferrer');
        }
    });
}

export { setupInteractions };