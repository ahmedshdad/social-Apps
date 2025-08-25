 



 
import { ImagePlus } from 'lucide-react'
import React, {    } from 'react'
 
 
 
 
import { useCreatePost } from '../../Hooks/useCreatePost'

export default function CreatePost() {

const { register,
    mutate,
    handleImage ,
    handleSubmit,} = useCreatePost()

  return (

    <form onSubmit={handleSubmit((data) => mutate(data))} className='p-5 bg-white rounded-2xl'>
      <p className='border-b-1 border-b-gray-200 pb-2 '>Post Something</p>

      <div className='py-5 px-1 flex gap-3 items-center'>
        <input
          {...register('body')}
          type="text"
          placeholder='body'
          className='border-gray-400 border-1 outline-blue-500 rounded-sm grow p-2'
        />
        <label htmlFor="uploadImage">
          <ImagePlus size={32} strokeWidth={0.5} className='cursor-pointer' />
        </label>
        <input ref={handleImage} type="file" hidden id="uploadImage" />
      </div>

      <button
        type='submit'
        className='w-full bg-blue-800 p-1 text-white rounded-2xl cursor-pointer'
      >
        Create Post
      </button>
    </form>
  )
}
