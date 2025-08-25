 
 
 
 
 
import Loading from '../loading/Loading'
  
import Posts from '../../components/posts/Posts'
import { useDetails } from '../../Hooks/useDetails'


 export default function Details() {
const{data , error ,isError , isLoading}=  useDetails( )
  
 if(isLoading){
  return<Loading/>
}
if(isError){
  console.log(error);
  
  return <h2>errorrrrrrrrrr</h2>
}
 


 

 

   return (
     < >
       <div className='w-9/12 mx-auto  p-5 '>
         <Posts post={data.data.post} inSinglePage={false}/> 
       </div>
     </>
   )
 }
 

