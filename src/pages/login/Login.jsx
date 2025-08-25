 
 
import { Link  } from 'react-router-dom'
 
 


 
import BeatLoader from "react-spinners/BeatLoader";
 
import { useLogin } from '../../Hooks/useLogin';




export default function Login() {
const{ Isloading,register,handleSubmit,errors,sendValueToLogin,}=   useLogin()
 
  return (
    < >
     <title>Login</title>
      <div className='min-h-screen'>



        <form onSubmit={handleSubmit(sendValueToLogin)} className='w-1/2 mx-auto py-20 space-y-3'>



          <div className='flex flex-col gap-3'>
            <label htmlFor="email">email</label>
            <input {...register("email")} type="email" id="email" placeholder='ahmed@gmail.com' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />
            {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
          </div>
          <div className='flex flex-col gap-3'>
            <label htmlFor="Password"> Password</label>
            <input {...register("password")} type="Password" id="Password" placeholder='Password' className='py-1 px-3 bg-white focus:outline-blue-300 rounded-md  ' />

            {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
          </div>


          <div className='flex gap-20'>

            <button disabled={Isloading ? true : false} className='btn'>
              {Isloading ? <BeatLoader /> : "login"}
            </button>
            <p>don`t have an account ?  <Link to={'/Register'} className=' text-blue-500 underline'>create account </Link> </p>
          </div>

        </form>

      </div>
    </>
  )
}
