import { useContext, useRef, useState } from "react"
import { TokenContext } from "../context/token.context"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import axios from "axios"
import toast from "react-hot-toast"

export function usePostOptions(post_id) {
  const { token } = useContext(TokenContext)
  const QueryClient = useQueryClient()
  const [isEditing, setIsEditing] = useState(false)
  const handleImage = useRef()
  const { handleSubmit, register, } = useForm()


  function deletePost() {
    const options = {
      method: 'DELETE',
      url: `https://linked-posts.routemisr.com/posts/${post_id}`,
      headers: {
        token,
      }

    }


    return axios.request(options)
  }

  const { mutate: deleteMutate } = useMutation({

    mutationFn: deletePost,
    onSuccess: (res) => {
      console.log(res);
      QueryClient.invalidateQueries(['All Posts'])
      toast.success('post deleted')

    },
    onError: (err) => {
      console.log(err)

    }

  })





  function updatePost(data) {
    const myForm = new FormData()
    if (data.body) {
      myForm.append("body", data.body)
    }
    if (handleImage.current.files[0]) {
      myForm.append("image", handleImage.current.files[0])
    }

    console.log(handleImage.current.files);
    
    

    return axios.put(
      `https://linked-posts.routemisr.com/posts/${post_id}`,
      myForm,
      {
        headers: {
          token,
        }
      }
    )
  }


  const { mutate: updateMutate } = useMutation({

    mutationFn: updatePost,
    onSuccess: (res) => {
      console.log(res);
      QueryClient.invalidateQueries(['All Posts'])
      toast.success('post updated')

      setIsEditing(false)

    },
    onError: (err) => {
      console.log(err)

    }

  })

  return {
    updateMutate,
    deleteMutate,
    register,
    handleSubmit,
    isEditing,
    setIsEditing,
    handleImage,
  }
}