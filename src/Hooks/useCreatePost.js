import { useContext, useRef } from "react"
import { useForm } from "react-hook-form"
import { TokenContext } from "../context/token.context"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import axios from "axios"

 export function useCreatePost(){
      const handleImage = useRef()
  const { handleSubmit, register , reset } = useForm()
  const { token } = useContext(TokenContext)
  const queryClient = useQueryClient()
 




  async function handelCreatePost(value) {

    const myForm = new FormData()
    if (value.body) {
      myForm.append("body", value.body)
    }
    if (handleImage.current.files[0]) {
      myForm.append("image", handleImage.current.files[0])
    }


    return axios.post(
      'https://linked-posts.routemisr.com/posts',
      myForm,
      {
        headers: { token },
      }
    )
  }

  const { mutate } = useMutation({
    mutationFn: handelCreatePost,
    onSuccess: (res) => {
      if (res.data.message === 'success') {
        toast.success('Post Created')
        queryClient.invalidateQueries(['All Posts'])
       
         reset()
           handleImage.current.value = ""
      }
    },
    onError: (err) => {
      console.log(err)
      toast.error('Something went wrong')
    }
  })


  return{
    register,
    mutate,
    handleSubmit,
    handleImage ,
  }
 }