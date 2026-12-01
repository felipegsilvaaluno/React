import { test, expect } from '@playwright/test';

// Entra no TaskFlow com o usuário de teste do e2e/.env
async function fazerLogin(page) {
    await page.goto('/login');
    await page.getByPlaceholder('Usuário').fill(process.env.E2E_EMAIL);
    await page.getByPlaceholder('Senha').fill(process.env.E2E_SENHA);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByRole('heading', { name: 'A Fazer' })).toBeVisible();
}

// Acha uma coluna do Kanban pelo título dela (classe .coluna em ColunaKanban.jsx)
function coluna(page, titulo) {
    return page.locator('.coluna').filter({
        has: page.getByRole('heading', { name: titulo }),
    });
}

test('ciclo de vida de uma tarefa: criar, mover e excluir', async ({ page }) => {
    const nome = `Tarefa E2E ${Date.now()}`;

    // Aceita automaticamente o window.confirm() ao excluir a tarefa
    page.on('dialog', (dialog) => dialog.accept());

    await fazerLogin(page);

    // CT-01 · criar e conferir que ficou no banco (F5)
    await page.getByTitle('Nova tarefa em A Fazer').click();

    const campoTarefa = page.getByRole('textbox', { name: 'Tarefa' });
    await campoTarefa.fill(nome);
    await expect(campoTarefa).toHaveValue(nome);

    await page.getByRole('combobox', { name: 'Prioridade', exact: true }).selectOption({ label: 'Alta' });
    await page.getByRole('button', { name: 'Salvar' }).click();

    await expect(coluna(page, 'A Fazer').getByText(nome)).toBeVisible();
    await page.reload();
    await expect(coluna(page, 'A Fazer').getByText(nome)).toBeVisible();

    // CT-02 · mover para Andamento
    const card = page.getByRole('listitem').filter({ hasText: nome });
    await card.getByRole('button', { name: '→' }).click();
    await expect(coluna(page, 'Andamento').getByText(nome)).toBeVisible();

    // CT-04 · excluir e conferir depois do F5 (usa .btn-excluir pois o ícone é ✕)
    await card.locator('.btn-excluir').click();
    await expect(page.getByText(nome)).toHaveCount(0);
    await page.reload();
    await expect(page.getByText(nome)).toHaveCount(0);
});