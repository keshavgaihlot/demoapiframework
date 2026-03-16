import { test, expect} from '@playwright/test';
import UserService  from '../services/userService';

test('Get Users API Test', async ()=> {

    const userService = new UserService()
    const response = await userService.getUsers()

    expect(response.status()).toBe(200)
})

test('Create User API Test', async ()=> {

    const userService = new UserService()

    const payload = {
        name: "Keshav Gaihlot",
        job: "QA Engineer"
    }
    const response = await userService.createUser(payload)
    expect(response.status()).toBe(201)
})