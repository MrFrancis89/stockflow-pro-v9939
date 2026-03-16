// compras.js — StockFlow Pro v9.9.5
// ══════════════════════════════════════════════════════════════════
// v9.7.4 — textContent em vez de innerText (sem reflow)
// v9.9.5 — atualizarPainelCompras() e gerarTextoCompras() lêem
//   appStore.estoqueItens em vez de varrer o DOM por checkboxes.
//   Elimina querySelectorAll('#lista-itens-container tr…') nestas
//   funções — o store já contém o estado `c: boolean` atualizado
//   via salvarDados() a cada alternarCheck/alternarTodos.
// ══════════════════════════════════════════════════════════════════

import { obterDataAmanha } from './utils.js';
import appStore from './store.js';

export function atualizarPainelCompras() {
    const ulCompras   = document.getElementById('lista-compras-visual');
    const areaCompras = document.getElementById('area-compras');
    if (!ulCompras || !areaCompras) return;

    // v9.9.5: lê do store — sem querySelectorAll no DOM
    const itens  = appStore.get('estoqueItens') || [];
    const nomes  = itens
        .filter(d => d.c)
        .map(d => d.n)
        .sort((a, b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }));

    ulCompras.innerHTML = '';

    // #16 — Empty state: nenhum item marcado
    let emptyEl = areaCompras.parentElement?.querySelector('#compras-empty-state');

    if (nomes.length === 0) {
        areaCompras.style.display = 'none';
        if (!emptyEl) {
            emptyEl = document.createElement('div');
            emptyEl.id = 'compras-empty-state';
            emptyEl.className = 'compras-empty-state';
            emptyEl.innerHTML = `
                <span class="empty-state-icon" aria-hidden="true">🛒</span>
                <span class="empty-state-msg">Nenhum item marcado.</span>
                <span class="empty-state-hint">Marque itens na aba <strong>Estoque</strong> para montar sua lista de compras.</span>
            `;
            areaCompras.parentElement.appendChild(emptyEl);
        }
        emptyEl.style.display = '';
        return;
    }

    // Tem itens: oculta empty state e exibe a lista
    if (emptyEl) emptyEl.style.display = 'none';
    areaCompras.style.display = 'block';

    nomes.forEach(nome => {
        const li = document.createElement('li');
        li.textContent = nome;
        ulCompras.appendChild(li);
    });
}

export function gerarTextoCompras() {
    // v9.9.5: lê do store — sem querySelectorAll no DOM
    const itens = appStore.get('estoqueItens') || [];
    const nomes = itens
        .filter(d => d.c)
        .map(d => d.n)
        .sort((a, b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }));

    return `*LISTA DE COMPRAS ${obterDataAmanha()}*\n\n` + nomes.join('\n') + '\n';
}