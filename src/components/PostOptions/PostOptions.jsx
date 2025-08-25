 
import { Dropdown, DropdownItem } from 'flowbite-react'
 
 
 
import { ImagePlus } from 'lucide-react'
 
import { usePostOptions } from '../../Hooks/usePostOptions'
  
 export default function PostOptions({ post_id }) {

 const {updateMutate,
    deleteMutate,
    register,
    handleSubmit,
      setIsEditing,
    handleImage,
    isEditing,}=usePostOptions(post_id)

 

   return (

<div>
  
     <div className='bg-blue-500'>

        <Dropdown   placement="right-start" >
        <DropdownItem onClick={()=> setIsEditing(!isEditing)}   className='bg-white'> edit      </DropdownItem>
        <DropdownItem onClick={deleteMutate}   className='bg-white'>delete    </DropdownItem>
        
      </Dropdown>

 
      {isEditing && (
        <div className= "p-5  bg-gray-100 rounded-md mt-2">
           <form   onSubmit={handleSubmit((data) => updateMutate(data))} className='p-5 bg-white rounded-2xl'>
       

      <div className='py-5 px-1 flex gap-3 items-center'>
        <input
           {...register('body')}
          type="text"
          placeholder='body'
          className='border-gray-400 border-1 outline-blue-500 rounded-sm grow p-2'
        />
        <label>
          <ImagePlus size={32} strokeWidth={0.5} className='cursor-pointer' />
        <input   ref={handleImage} type="file" hidden />
        </label>
      </div>

      <button
        type='submit'
        className='w-full bg-blue-800 p-1 text-white rounded-2xl cursor-pointer'
        
      >
        Update Post  </button>
    
    </form>
          <p>Edit your post here...</p>
        </div>
      )}

 
     </div>
     </div>
   )
 }
 
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

 


