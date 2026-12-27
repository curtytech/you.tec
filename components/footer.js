(function (global) {
    const curty = global.curty;
    const { escapeHtml, rootAttributes } = curty;

    // import { footer } from './footer.html';

    // curty.component('footer', (props) => footer);

    curty.component('footer', (props) => `
    <p ${rootAttributes(props, 'rounded bg-white/70 px-3 py-2 text-sm text-slate-900')}>
      ${escapeHtml(props.value ?? '')}
    </p>
  `);
})(window);
