import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useContext } from "react"
import { useParams } from "react-router-dom"
import { TokenContext } from "../context/token.context"

 


export function useDetails( ){
    const { token } = useContext(TokenContext)
     const {id} =useParams()
         
    function getPostDetails(){
      const options={
        method:"GET",
        url:`https://linked-posts.routemisr.com/posts/${id}`,
        headers : {
            token ,
        }
      }
        return axios.request(options)
    }
    const {data ,  error  , isError,isLoading }= useQuery({
    queryKey : ['Post Details' , id],
    queryFn:getPostDetails,
      enabled: !!id,
     })

return {
    data ,
    error,
    isError,
    isLoading,
}
 }