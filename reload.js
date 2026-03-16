// reload.js — StockFlow Pro v9.9.39
// ══════════════════════════════════════════════════════════════════
// v9.9.5  — recarregarDados() sem location.reload()
// v9.9.39 — Usa carregarDados() que já é escopo-consciente
//            (lê do estoque ativo via storage.js multi-estoque).
//            Sem alteração na assinatura pública — todos os callers
//            continuam funcionando sem modificação.
// ══════════════════════════════════════════════════════════════════

import { carregarDados }          from './storage.js';
import { renderizarListaCompleta } from './ui.js';
import { atualizarDropdown }      from './dropdown.js';
import { atualizarPainelCompras } from './compras.js';
import { verificarAlertas }       from './alerta.js';
import { initSwipe }              from './swipe.js';
import { mostrarToast }           from './toast.js';
import appStore                   from './store.js';

/**
 * Atualiza a UI com os dados mais recentes do localStorage,
 * sem recarregar a página.
 *
 * @param {object} [opcoes]
 * @param {string|null} [opcoes.toast]         - Mensagem via mostrarToast (opcional).
 * @param {boolean}     [opcoes.scrollTopo=true] - Se true, faz scroll para o topo.
 */
export function recarregarDados({ toast = null, scrollTopo = true } = {}) {
    // 1. Lê dados frescos do estoque ativo (multi-estoque aware)
    const dados = carregarDados() || [];

    // 2. Atualiza store
    appStore.set({ estoqueItens: dados });

    // 3. Re-renderiza
    renderizarListaCompleta(dados);
    atualizarDropdown();
    atualizarPainelCompras();
    verificarAlertas();
    initSwipe();

    // 4. Notifica módulos secundários
    document.dispatchEvent(new CustomEvent('sf:dados-recarregados'));

    // 5. Feedback
    if (toast) mostrarToast(toast);
    if (scrollTopo) window.scrollTo({ top: 0, behavior: 'instant' });
}
