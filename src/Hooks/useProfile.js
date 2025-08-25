import { useContext } from "react"
import { TokenContext } from "../context/token.context"
import axios from "axios"
import { useQuery } from "@tanstack/react-query"

 export function useProfile(){

     const {token , userId} = useContext(TokenContext)
    
    
    function getUserPosts(){
    const options ={
      method : 'get' ,
      url : `https://linked-posts.routemisr.com/users/${userId}/posts`,
      headers:{
        token,
      }
    }
    return axios.request(options)
    }
    
    const {data , isLoading } =useQuery({
      queryKey:['user post' , userId],
      queryFn:getUserPosts
    })
   
    

    return{
        data,
        isLoading,
    }
 }