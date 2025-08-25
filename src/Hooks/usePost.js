import { useContext, useState } from "react"
import { TokenContext } from "../context/token.context"
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from "axios";

 export function usePost(post){

 const {token , userId} = useContext(TokenContext)
 
 
 


 const[comment , setComment]=useState('')
 
const QueryClient = useQueryClient()


    function createComment (){
   
    
     const options  = {
      method :'POST' ,
      url:'https://linked-posts.routemisr.com/comments',
      data :{ 
        content:comment  ,
        post : post.id,
      },
      headers:{
        token, 
      }
    }
       return axios.request(options)
      
  
   }

   const {mutate , isPending}=useMutation({
    mutationFn:createComment,
    onSuccess:(response)=>{
      
      toast.success('comment created successfully')
      setComment('')
      QueryClient.invalidateQueries(['All Posts'])
    },
    onError:(error)=>{
           
          toast.error(error.response.data.error) 
    }
   })
   



 
  
  const firstComment = post.comments?.[0]
  const USER_IMAGE = 'https://cdn-icons-png.flaticon.com/512/149/149071.png'


  return{
   userId ,
   mutate,
   isPending,
   firstComment,
   USER_IMAGE,
    comment,
    setComment,

  }

 }