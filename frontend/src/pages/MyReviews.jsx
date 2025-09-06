import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reviewsAPI } from '../services/api';
import StarRating from '../components/StarRating';
import { BookOpen, Calendar, MessageSquare, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 0, comment: '' });

  useEffect(() => {
    fetchMyReviews();
  }, [currentPage]);

  const fetchMyReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewsAPI.getMyReviews({
        page: currentPage,
        limit: 10
      });
      
      setReviews(response.data.reviews);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load your reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review._id);
    setEditForm({
      rating: review.rating,
      comment: review.comment
    });
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
    setEditForm({ rating: 0, comment: '' });
  };

  const handleRatingChange = (rating) => {
    setEditForm({ ...editForm, rating });
  };

  const handleCommentChange = (e) => {
    setEditForm({ ...editForm, comment: e.target.value });
  };

  const handleUpdateReview = async (reviewId) => {
    if (!editForm.rating || !editForm.comment.trim()) {
      toast.error('Please provide both rating and comment');
      return;
    }

    try {
      const response = await reviewsAPI.update(reviewId, {
        rating: editForm.rating,
        comment: editForm.comment.trim()
      });
      
      toast.success('Review updated successfully!');
      setEditingReview(null);
      setEditForm({ rating: 0, comment: '' });
      fetchMyReviews();
    } catch (error) {
      console.error('Error updating review:', error);
      toast.error(error.response?.data?.message || 'Failed to update review');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await reviewsAPI.delete(reviewId);
      toast.success('Review deleted successfully!');
      fetchMyReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast.error(error.response?.data?.message || 'Failed to delete review');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`px-3 py-2 rounded-lg ${
            i === currentPage
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex justify-center items-center space-x-2 mt-8">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        {pages}
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    );
  };

  if (loading && reviews.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Reviews</h1>
        <p className="text-gray-600">
          Manage and view all your book reviews
        </p>
      </div>

      {reviews.length > 0 ? (
        <>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review._id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <Link
                      to={`/book/${review.bookId._id}`}
                      className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-2"
                    >
                      <BookOpen className="h-5 w-5" />
                      <h3 className="text-lg font-semibold">{review.bookId.title}</h3>
                    </Link>
                    <p className="text-gray-600 mb-3">by {review.bookId.author}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(review)}
                      className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                      title="Edit review"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete review"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {editingReview === review._id ? (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rating
                      </label>
                      <StarRating
                        rating={editForm.rating}
                        onRatingChange={handleRatingChange}
                        interactive={true}
                        size="lg"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor={`comment-${review._id}`} className="block text-sm font-medium text-gray-700 mb-2">
                        Comment
                      </label>
                      <textarea
                        id={`comment-${review._id}`}
                        value={editForm.comment}
                        onChange={handleCommentChange}
                        rows={3}
                        className="input-field"
                        maxLength={500}
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        {editForm.comment.length}/500 characters
                      </p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleUpdateReview(review._id)}
                        className="btn-primary"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <StarRating rating={review.rating} size="md" />
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(review.createdAt)}
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2">
                      <MessageSquare className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {renderPagination()}
        </>
      ) : (
        <div className="text-center py-12">
          <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start reviewing books to see them here!
          </p>
          <Link to="/" className="btn-primary">
            Browse Books
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyReviews;

