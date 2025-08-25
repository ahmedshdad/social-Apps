 
import React from 'react'
 
 
import Loading from '../loading/Loading'
import Posts from '../../components/posts/Posts'
import { useProfile } from '../../Hooks/useProfile'
 

 
export default function Profile() {
const{data ,isLoading}=  useProfile()
 if(isLoading){
  return <Loading/>
 }
 
  

  return (
    < >
      <title>Profile</title>
       

<div className='w-9/12 mx-auto py-7'>

{data.data.posts.length === 0 
  ?<div className='h-screen flex justify-center items-center'><p className="text-gray-800">No posts yet.</p> </div>
  : data.data.posts.map((post) => (
      <Posts   post={post} inSinglePage={true} />
    ))
}
</div>


      
    </>
  )
}



