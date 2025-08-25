 
import React from "react"
import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"
 
import CreatePost from "../../components/CreatePost/CreatePost"
import Posts from "../../components/posts/Posts"
import { useHome } from "../../Hooks/useHome"

export default function Home() {
  const { data, isError, isLoading, page, incPage, decPage } = useHome()

  if (isLoading) {
    return (
      <div className="w-9/12 p-5 mx-auto space-y-5">
        <Skeleton className="h-75 my-5" baseColor="#ddd" count={10} />
      </div>
    )
  }

  if (isError) {
    return <h2 className="text-red-500 text-center">Error fetching posts</h2>
  }

  return (
    <>
      <title>Home</title>

      <div className="w-9/12 p-5 mx-auto space-y-5">
        <CreatePost />
        {data?.data?.posts?.map((post) => (
          <Posts key={post._id} post={post} inSinglePage={true} />
        ))}

        <div className="flex justify-between">
          <button onClick={decPage} disabled={page === 1} className="btn">
            prev
          </button>
          <button onClick={incPage} className="btn">
            next
          </button>
        </div>
      </div>
    </>
  )
}
