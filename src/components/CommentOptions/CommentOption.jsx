 
 

import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Dropdown, DropdownItem } from 'flowbite-react'
import { TokenContext } from '../../context/token.context'
import { useContext, useState } from 'react'
import toast from 'react-hot-toast'

export default function CommentOption({ commentId }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newComment, setNewComment] = useState("")
  const { token } = useContext(TokenContext)
  const QueryClient = useQueryClient()

  //  Delete comment
  function deleteComment() {
    return axios.request({
      method: 'DELETE',
      url: `https://linked-posts.routemisr.com/comments/${commentId}`,
      headers: { token }
    })
  }

  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      QueryClient.invalidateQueries(['All Posts'])
      toast.success('Comment deleted')
    },
    onError: (err) => console.log(err)
  })

  //  Update comment
  function updateComment() {
    return axios.request({
      method: 'PUT',
      url: `https://linked-posts.routemisr.com/comments/${commentId}`,
      headers: { token },
      data: { content: newComment }  
    })
  }

  const { mutate: updateMutate } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      QueryClient.invalidateQueries(['All Posts'])
      toast.success('Comment updated')
      setIsEditing(false)  
      setNewComment("")
    },
    onError: (err) => console.log(err)
  })

  return (
    <div className= 'bg-blue-500 p-2 rounded '>
      <Dropdown placement="right-start">
        <DropdownItem onClick={() => setIsEditing(true)} className='bg-white'>Edit</DropdownItem>
        <DropdownItem onClick={deleteMutate} className='bg-white'>Delete</DropdownItem>
      </Dropdown>

 
      {isEditing && (
        <div className="w-full mt-2 bg-white p-2 rounded shadow">
          <textarea
            className="w-full p-2 border rounded"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Edit your comment..."
          />
          <div className="flex gap-2 mt-2">
            <button 
              onClick={() => updateMutate()} 
              className="px-3 py-1 bg-green-500 text-white rounded">
              Save
            </button>
            <button 
              onClick={() => { setIsEditing(false); setNewComment("") }} 
              className="px-3 py-1 bg-gray-400 text-white rounded">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
