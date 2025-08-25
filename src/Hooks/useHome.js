 
import { useContext, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { TokenContext } from "../context/token.context"

export function useHome() {
  const { token } = useContext(TokenContext)
  const [page, setPage] = useState(1)
  const queryClient = useQueryClient()

  function incPage() {
    setPage((prev) => prev + 1)
    queryClient.invalidateQueries(["All Posts", page + 1])
  }

  function decPage() {
    if (page > 1) {
      setPage((prev) => prev - 1)
      queryClient.invalidateQueries(["All Posts", page - 1])
    }
  }

  function getAllPosts() {
    return axios.get(
      `https://linked-posts.routemisr.com/posts?limit=10&sort=-createdAt&page=${page}`,
      { headers: { token } }
    )
  }

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["All Posts", page],
    queryFn: getAllPosts,
    refetchOnMount: false,
  })

  return { data, error, isError, isLoading, page, incPage, decPage }
}

