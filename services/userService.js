import ApiClient from  "../utiles/apiClient";

export default class UserService {

    constructor(){
        this.api = new ApiClient()
        this.baseUrl = "https://jsonplaceholder.typicode.com/posts"
    }

    async getUsers(){
        return await this.api.getRequest(`${this.baseUrl}`)
    }

    async createUser(payload){
        return await this.api.postRequest(`${this.baseUrl}`, payload)
    }
}