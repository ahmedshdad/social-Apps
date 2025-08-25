import React, {   } from 'react'
 
import { Link,   } from 'react-router-dom'
 import { useNavigate } from "react-router-dom";

 
import BeatLoader from "react-spinners/BeatLoader";
import { useRegister } from '../../Hooks/useRegister'
  




export default function Register() {
   
 const { Isloading ,
    register,
    handleSubmit,
    errors,
    getValues,} =useRegister()



  return (
    < >
     <title>Register</title>
      <div className='  min-h-screen'>



        <form onSubmit={handleSubmit(getValues)} className='w-1/2 mx-auto py-20 space-y-3'>


          <div className='flex flex-col gap-3'>
            <label htmlFor="name"> userName</label>
            <input {...register("name")} type="text" id="name" placeholder='userName' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />

            {errors.name && <p className='text-red-500'>{errors.name.message}</p>}



          </div>
          <div className='flex flex-col gap-3'>
            <label htmlFor="email"> email</label>
            <input {...register("email")} type="email" id="email" placeholder='email' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />
            {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
          </div>
          <div className='flex flex-col gap-3'>
            <label htmlFor="Password"> Password</label>
            <input {...register("password")} type="Password" id="Password" placeholder='Password' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />

            {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
          </div>
          <div className='flex flex-col gap-3'>
            <label htmlFor="rePassword"> rePassword</label>
            <input  {...register("rePassword")} type="Password" id="rePassword" placeholder='rePassword' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />
            {errors.rePassword && <p className='text-red-500'>{errors.rePassword.message}</p>}

          </div>
          <div className='flex flex-col gap-3'>
            <label htmlFor="dateOfBirth"> dateOfBirth</label>
            <input  {...register("dateOfBirth")} type="date" id="dateOfBirth" className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />
            {errors.dateOfBirth && <p className='text-red-500'>{errors.dateOfBirth.message}</p>}

          </div>
          <div className=' '>

            <input   {...register("gender")} type="radio" name='gender' value='male' id="male" placeholder=' ' className='  ' />
            <label htmlFor="male"> male</label>
            <br />
            <input   {...register("gender")} type="radio" name='gender' value='female' id="female" placeholder=' ' className='  ' />
            <label htmlFor="female"> female</label>
            {errors.gender && <p className='text-red-500'>{errors.gender.message}</p>}

          </div>


          <div className='flex gap-20'>

            <button disabled={Isloading ? true : false}  className='btn'>
              {Isloading ?<BeatLoader/> :"Register"}
              </button>
            <p>Already have an account ?  <Link to={'/Login'} className=' text-blue-500 underline'>Login Now </Link> </p>


          </div>

        </form>

      </div>
    </>
  )
}
