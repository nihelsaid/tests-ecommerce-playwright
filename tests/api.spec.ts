import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test.describe('Tests API - JSONPlaceholder', () => {

  test('GET - Récupérer la liste des utilisateurs', async ({ request }) => {
    const response = await request.get(`${API}/users`);
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(users.length).toBe(10);
  });

  test('GET - Récupérer un utilisateur par id', async ({ request }) => {
    const response = await request.get(`${API}/users/1`);
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user).toHaveProperty('email');
  });

  test('POST - Créer un article', async ({ request }) => {
    const response = await request.post(`${API}/posts`, {
      data: { title: 'Test QA', body: 'Article créé par Nihel', userId: 1 },
    });
    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post.title).toBe('Test QA');
  });

  test('PUT - Modifier un article', async ({ request }) => {
    const response = await request.put(`${API}/posts/1`, {
      data: { id: 1, title: 'Titre modifié', body: 'Nouveau contenu', userId: 1 },
    });
    expect(response.status()).toBe(200);
    expect((await response.json()).title).toBe('Titre modifié');
  });

  test('DELETE - Supprimer un article', async ({ request }) => {
    const response = await request.delete(`${API}/posts/1`);
    expect(response.status()).toBe(200);
  });

  test('GET - Ressource inexistante renvoie 404', async ({ request }) => {
    const response = await request.get(`${API}/posts/99999`);
    expect(response.status()).toBe(404);
  });

});