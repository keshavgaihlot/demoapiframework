import { request } from 'playwright/test';

export default class ApiClient {

    async getRequest(url){
        const apiContext = await request.newContext();
        const response = await apiContext.get(url);
        return response;
    }

    async postRequest(url, body){
        const apiContext = await request.newContext();
        const response = await apiContext.post(url, {
            data: body 
        })
        return response;
    }
}