import { useQuery, useMutation, useQueryClient } from 'react-query'
import { CheckCircle, XCircle, MessageSquare } from 'lucide-react'
import { commentsAPI } from '../../services/api'
import toast from 'react-hot-toast'

function Comments() {
  const queryClient = useQueryClient()
  // Note: This would need a new endpoint to get all comments
  // For now, we'll show a placeholder
  const comments = []

  const approveMutation = useMutation(commentsAPI.approve, {
    onSuccess: () => {
      queryClient.invalidateQueries('comments')
      toast.success('Comment approved!')
    },
  })

  const deleteMutation = useMutation(commentsAPI.delete, {
    onSuccess: () => {
      queryClient.invalidateQueries('comments')
      toast.success('Comment deleted!')
    },
  })

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Comments Management</h2>

      <div className="card">
        {comments.length > 0 ? (
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment._id} className="border-b pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold">{comment.user?.name}</p>
                    <p className="text-sm text-gray-600">{comment.comment}</p>
                  </div>
                  <div className="flex space-x-2">
                    {!comment.isApproved && (
                      <button
                        onClick={() => approveMutation.mutate(comment._id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        <CheckCircle className="w-5 h-5" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteMutation.mutate(comment._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No comments to manage</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Comments


