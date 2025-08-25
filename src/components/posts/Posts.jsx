 import React, {    } from 'react'
 import { Forward, MessageCircle, ThumbsUp } from 'lucide-react'
 
import { Link } from 'react-router-dom'
 
 
 
 
import PostOptions from '../PostOptions/PostOptions'
import CommentOption from '../CommentOptions/CommentOption'
import moment from 'moment/moment'
import { usePost } from './../../Hooks/usePost';
 
 
 

 export default function Posts(  {post , inSinglePage}) {

const{ userId ,
   mutate,
   isPending,
   firstComment,
   USER_IMAGE,
    comment,
    setComment
    }= usePost(post)
   
  if (!post) {
  return <p className="text-gray-400 text-sm italic">No post found</p>
 }   
   return (
    <>
      <div  className=' post  bg-white p-5 rounded-lg space-y-4' >

          <div className='head-part  flex justify-between items-center'>
            <div className='left-part flex gap-4 items-center'>
              <img src={post.user.photo} className='w-15 h-15 rounded-full'  alt="" />
              <div>
                <h3 className='text-lg font-semibold '> {post.user.name}</h3>
                <h3>  {moment(post.createdAt).calendar()}</h3>
              </div>
            </div>

              {userId == post.user._id ? <PostOptions post_id={post.id}/>: ''}

          </div>

         

          <div className='body-part '>
            <h4> {post.body}</h4>
         {post.image && <img src={post.image} className='w-full' alt="" />}
             </div>

          <div className='footer-part  flex justify-between items-center px-4 '>
            <div className='flex gap-2 cursor-pointer'>
              <ThumbsUp className='hover:fill-blue-500 hover:text-blue-500 ' />
              <h4> like</h4>
            </div>
            <div className='flex gap-2 cursor-pointer'>
              <MessageCircle  />
            <h4>{post.comments?.length || 0} comment</h4>
            </div>
            <div className='flex gap-2 cursor-pointer'>
              <Forward  />
              <h4> share</h4>
            </div>
            
            
             </div>
 
    <div class="relative   ">
        
        
        <input value={comment } onChange={(e)=> setComment(e.target.value)} type="search" id="default-search" className="block w-full p-4 ps-2 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="send comment"   />
        <button disabled={isPending}   onClick={() => mutate()} type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
        
         {isPending ? '....':' comment'}
          </button>
         
    </div>
    
 
  
{!inSinglePage && (
  post.comments?.length > 0 ? (
      [...post.comments].reverse().map((comments) => (
      <div key={comments._id} className='p-3 bg-gray-200 rounded-md'>
        <div className='left-part flex gap-4 items-center justify-between'>
          <div className='flex gap-4 items-center'>
            <img 
            onError={(e) => { e.target.src = USER_IMAGE }} 
            src={comments.commentCreator?.photo || USER_IMAGE} 
            className='w-10 h-10 rounded-full'  
            alt="photo" 
          />
          <div>
            <h3 className='text-lg font-semibold'>
              {comments.commentCreator?.name || "user"}
            </h3>
            <h3>{moment(comments.createdAt).calendar()}</h3>
          </div>
          </div>


          {userId == comments.commentCreator._id ?  <CommentOption commentId={comments._id}/>:''}


        </div>
        <p className='p-3'>{comments.content}</p>
      </div>
    ))
  ) : (
    <p className="text-gray-400 text-sm italic">No comments yet</p>
  )
)}


  

{inSinglePage && (
  firstComment ? (
    <div className='p-3 bg-gray-200 rounded-md'>
      <div className='left-part flex gap-4 items-center justify-between'>
        <div className='flex gap-4 items-center'>
          <img 
          onError={(e) => { e.target.src = USER_IMAGE }} 
          src={firstComment?.commentCreator?.photo || USER_IMAGE} 
          className='w-10 h-10 rounded-full'  
          alt="photo" 
        />
        <div>
          <h3 className='text-lg font-semibold'>
            {firstComment?.commentCreator?.name || "user"}
          </h3>
          <h3>{moment(firstComment.createdAt).calendar()} </h3>
        </div>
        </div>

{userId == firstComment.commentCreator._id ? <CommentOption commentId={firstComment._id}/>:''}
      </div>
        
        
      <p className='p-3'>{firstComment?.content}</p>
    </div>
  ) : (
    <p className="text-gray-400 text-sm italic">No comments yet</p>
  )
)}

{inSinglePage && <Link to={`/details/${post.id}`} className='text-blue-700'>See All Comments</Link>}

 
        </div>

 
</>
        
   )
 }
 
 
 
 
 