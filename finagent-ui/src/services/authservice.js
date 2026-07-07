import api from "./api";


const USER_KEY = "finagent_user";



function cacheUser(user){

    localStorage.setItem(
        USER_KEY,
        JSON.stringify(user)
    );

}



// LOGIN

export async function login({email,password}){


    const response = await api.post(
        "/auth/login",
        {
            email,
            password
        }
    );


    localStorage.setItem(
        "token",
        response.data.token
    );


    cacheUser(response.data.user);


    return response.data;

}



// REGISTER


export async function register({name,email,password}){


    const response = await api.post(
        "/auth/register",
        {

            full_name:name,

            email,

            password

        }
    );


    localStorage.setItem(
        "token",
        response.data.token
    );


    cacheUser(response.data.user);


    return response.data;

}




export function getCurrentUser(){


    const raw = localStorage.getItem(USER_KEY);


    return raw 
    ? JSON.parse(raw)
    : null;


}



export function updateCurrentUser(partial){


    const current = getCurrentUser() || {};


    const updated={

        ...current,

        ...partial

    };


    cacheUser(updated);


    return updated;


}




export function logout(){


    localStorage.removeItem("token");


    localStorage.removeItem(USER_KEY);


}



// keeping this because frontend imports it

export async function requestPasswordReset({email}){


    return {

        sent:true,

        email

    };


}