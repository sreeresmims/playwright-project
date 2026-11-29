


class UserApi{
    // Constructor receives Playwright's request fixture
    constructor(request){
        this.request=request;
        this.baseURL = 'https://jsonplaceholder.typicode.com';
 
    }
   // get all users details
   async getAllUsers(){
      return await this.request.get(`${this.baseURL}/users`);
   }
   // get details of one user
   async getUserByID(userID){
       return await this.request.get(`${this.baseURL}/users/${userID}`);
   }

// POST: Create a new user with JSON request body

   async createUser(userdata){
      return await this.request.post( `${this.baseURL}/users`,
        {
            data:userdata,
            headers: {
                'Content-Type':'application/json' ,
                'Accept':'application/json'

            }
        }

    )
   }

   //Patch   Update only selected user fields
   async UpdateUser(userID,userData){
      return await this.request.patch(`${this.baseURL}/users/${userID}`,
        {
            data:userData,
            headers:{
                'Content-Type':'application/json',
                'Accept':'application/json'
            }
    }

    )

   }




}
module.exports = { UserApi };