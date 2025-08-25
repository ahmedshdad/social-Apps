import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { TokenContext } from "../context/token.context"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import toast from "react-hot-toast"
  import * as Zod from "zod"

const schema = Zod.object({
  email: Zod.string().nonempty("email is requierd").regex(/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim, "must be valid email"),
  password: Zod.string().nonempty("password is requierd").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Your password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."),
})
 export function useLogin(){
     const [Isloading, setIsloading] = useState('')
  const navigate = useNavigate()
    const {setToken} =useContext(TokenContext)
 

  let { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },

    resolver: zodResolver(schema)

  })


  async function sendValueToLogin(values) {
    const loadingId = toast.loading('loading..........')

    try {
      const options = {
        method: 'post',
        url: 'https://linked-posts.routemisr.com/users/signin',
        data: values

      }

      const { data } = await axios.request(options)
      
      toast.success('logged in successfully')
      navigate('/home')
      setToken(data.token)
      localStorage.setItem("token" , data.token)

    } catch (error) {

      toast.error(error.response.data.error)

    } finally {

      toast.dismiss(loadingId)
      setIsloading(false)
    }

  }



  return{
    Isloading,
    register,
    handleSubmit,
    errors,
    sendValueToLogin,

  }
 }