
const { test, expect } = require('@playwright/test');
const { UserApi } = require('../../api/UserApi');

test.describe('Rest API Testing - Users', () =>    
{
    let userApi;

    test.beforeEach(async ({ request }) => {
        userApi = new UserApi(request);
    });

    // API01 - GET all users
    test('API01 - Verify GET all users', async () => {
        const response = await userApi.getAllUsers();

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.length).toBeGreaterThan(0);

        console.log(responseBody);
    });

    // API02 - GET user by ID
    test('API02 - Verify GET user by ID', async () => {
        const response = await userApi.getUserByID(1);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id).toBe(1);
        expect(responseBody.name).toBeTruthy();
        expect(responseBody.email).toBeTruthy();

        console.log(responseBody);
    });

    // API03 - POST create user
    test('API03 - Verify POST create user', async () => {
        const userData = {
            name: 'Sree',
            username: 'sree123',
            email: 'sree@gmail.com'
        };

        const response = await userApi.createUser(userData);

        expect(response.status()).toBe(201);

        const responseBody = await response.json();

        expect(responseBody.name).toBe(userData.name);
        expect(responseBody.username).toBe(userData.username);
        expect(responseBody.email).toBe(userData.email);

        console.log(responseBody);
    });

    // API04 - PATCH update user
    test('API04 - Verify PATCH update user', async () => {
        const userID = 1;

        const userData = {
            email: 'updateduser@gmail.com'
        };

        const response = await userApi.UpdateUser(userID, userData);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.email).toBe(userData.email);

        console.log(responseBody);
    });
});
