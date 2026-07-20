import conf from "../conf/conf";
import {Client,Account,Id} from "appwrite"

export class AuthService 
{
    client=new Client()
    account;

    constructor()
    {
        this.client
        .setEndpoint(conf.VITE_ENDPOINT)
        .setProject(conf.VITE_PROJECT_ID);

        this.account=new Account(this.client);
    }


    // Creating New Account 

    async create_account({email,password,name})
    {
        try{
            const user_account=await this.account.create(ID.unique(),email,password,name);

            if(user_account)
            {
                // Calling login method
                return this.login({email,password})
            }
            else
                return;

        }
        catch(error)
        {
            throw error;
        }
    }

    // Login using ID and Password

    async login({email,password})
    {
        try
        {
            const login_session=await this.account.createEmailSession(email,password);

            return login_session
        }
        catch(error)
        {
            throw(error);
        }
    }


    // Checking if the user is Loggon or not

    async getCurrentUser()
    {
        try{
            return await this.account.get();

        }
        catch(error)
        {throw error;}

        return null;
    }



    // Login OUT 


    async logout()
    {
        try{
            return this.account.deleteSession();
        }
        catch(error)
        {
            throw error;
        }
        
    }
}
const authservice=new AuthService();
export default AuthService

