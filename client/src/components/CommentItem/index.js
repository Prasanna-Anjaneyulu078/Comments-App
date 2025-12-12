import React from 'react'
import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentList, onIsLike, onDeleteComment} = props
  const {name, commentText, isLiked, color, _id} = commentList
  const onClickIsLikeIcon = () => {
    onIsLike(_id)
  }
  const onClickDeleteIcon = () => {
    onDeleteComment(_id)
  }
  const isLikedImage = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const likeBtnColor = isLiked ? 'liked-color' : 'normal-color'
  return (
    <li>
      <div className="list-constiner">
        <p className={`name-first-letter ${color}`}>{name[0]}</p>
        <div className="comment-list-constiner">
          <h1 className="comment-name">
            {name}
            <span className="comment-time">
              {formatDistanceToNow(new Date())}
            </span>
          </h1>
          <p className="comment-desc">{commentText}</p>
        </div>
      </div>
      <div className="like-constiner">
        <button
          type="button"
          className={`like-btn ${likeBtnColor}`}
          onClick={onClickIsLikeIcon}
        >
          <img src={isLikedImage} alt="like" />
          Like
        </button>
        <button
          type="button"
          className="delete-btn"
          data-testid="delete"
          onClick={onClickDeleteIcon}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
