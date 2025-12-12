import React,{useState, useEffect} from 'react'
import axios from 'axios'
import CommentItem from '../CommentItem'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Spinner } from 'react-bootstrap';
import './index.css'

const API_URL = "https://comments-app-rose.vercel.app"

const initialContainerBackgroundClassNames = [
  'amber', 'blue', 'orange', 'emerald', 'teal', 'red', 'light-blue',
]

const getRandomColor = () => {
  const randomIndex = Math.floor(Math.random() * initialContainerBackgroundClassNames.length)
  return initialContainerBackgroundClassNames[randomIndex]
}

const Comments = () => {
  const [commentsList, setCommentsList] = useState([])
  const [commentsCount, setCommentsCount] = useState(0)
  const [name, setName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [loading, setLoading] = useState(true);

  // Fetch once
  
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const result = await axios.get(`${API_URL}/comments`);
        setCommentsList(result.data);
        setCommentsCount(result.data.length);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false); // stop spinner
      }
    };

    fetchComments();
  }, []);

  // Like Icon Toggle
  
  const onIsLikeIcon = id => {
    const updatedList = commentsList.map(comment =>
      comment._id === id ? { ...comment, isLiked: !comment.isLiked } : comment
    )

    setCommentsList(updatedList) // Instant UI update

    const updatedComment = updatedList.find(c => c._id === id)

    axios.put(`${API_URL}/comments/${id}`, {
      isLiked: updatedComment.isLiked
    })
    .catch(err => console.log(err))
  }

  // Delete Comment
  
  const onDeleteComment = id => {
    axios.delete(`${API_URL}/comments/${id}`)
      .then(() => {
        const updatedList = commentsList.filter(c => c._id !== id)
        setCommentsList(updatedList)
        setCommentsCount(updatedList.length)
      })
      .catch(err => console.log(err))
  }

  // Add Comment

  const onAddComment = event => {
    event.preventDefault()

    if (name !== '' && commentText !== '') {
      const newComment = {
        name,
        commentText,
        isLiked: false,
        color: getRandomColor()
      }

      axios.post(`${API_URL}/comments`, newComment)
        .then(res => {
          setCommentsList(prev => [...prev, res.data])
          setCommentsCount(prev => prev + 1)
        })
        .catch(err => console.log(err))

      setName('')
      setCommentText('')
    }
  }

  return (
    <div className="bg-conatiner">
      <h1 className="main-heading">Comments</h1>

      <div className="comment-conatiner">
        <img
          src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
          alt="comments"
          className="comments-logo"
        />

        <form className="form-container" onSubmit={onAddComment}>
          <p className="para-desc">Say something about 4.0 Technologies</p>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <textarea
            placeholder="Your Comment"
            className="comment-text"
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
          />

          <button type="submit" className="comment-btn">
            Add Comment
          </button>
        </form>
      </div>

      <hr className="h-line" />

      <p className="comments">
        <span className="comments-count-span">{commentsCount}</span> Comments
      </p>

      {loading ? (
        <div className="text-center my-3">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <ul className="comment-item-container">
          {commentsList.map(eachComment => (
            <CommentItem
              key={eachComment._id}
              commentList={eachComment}
              onIsLike={onIsLikeIcon}
              onDeleteComment={onDeleteComment}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default Comments
