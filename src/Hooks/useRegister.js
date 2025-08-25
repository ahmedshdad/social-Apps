import * as Zod from "zod"
 
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";


const schema = Zod.object({
  name: Zod.string().nonempty("name is requierd").min(3, "Min char 3 ").max(20, "Max char 20 "),
  email: Zod.string().nonempty("email is requierd").regex(/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim, "must be valid email"),
  password: Zod.string().nonempty("password is requierd").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Your password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."),
  rePassword: Zod.string().nonempty("rePassword is requierd"),
 gender: Zod.enum(['male', 'female'], { required_error: "gender is required"  ,
  }),

  dateOfBirth: Zod.coerce.date().refine((val) => {
    let nowDate = new Date().getFullYear()
    let DateOfBirth = val.getFullYear()
    return (nowDate - DateOfBirth) >= 19
 
  }, "  invalid must be bigger than 18")


}).refine((date) => {
  return date.password == date.rePassword

}, { message: "rePassword must be match password", path: ["rePassword"] })



export function useRegister(){


     const navigate =   useNavigate()

 const [Isloading , setIsloading]=useState('')



  let { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues:{ name : '', email : '', password : '', rePassword : '', gender:'male', dateOfBirth:'', },

    resolver: zodResolver(schema)

  })


   async function getValues(data) {


    const loading  = toast.loading("loading........")
    setIsloading(true)

   try {
     
     const options = {
      method : "post" ,
      url : "https://linked-posts.routemisr.com/users/signup",
        data,
     }
     const response =await axios.request(options)
     console.log(response.data);
     toast.success('Successfully!!')
      navigate('/login')

   } catch (error) {
    console.log(error.response.data);
    toast.error(error.response.data.error)
    
   }finally{

    toast.dismiss(loading)
    setIsloading(false)
   }

  }


  return{
    Isloading ,
    register,
    handleSubmit,
    errors,
    getValues,
  }
 }