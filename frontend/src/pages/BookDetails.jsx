import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { booksAPI, reviewsAPI } from '../services/api';
import StarRating from '../components/StarRating';
import { ArrowLeft, User, Calendar, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const BookDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [userReview, setUserReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    comment: ''
  });

  useEffect(() => {
    fetchBookDetails();
  }, [id]);

  const fetchBookDetails = async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getById(id);
      setBook(response.data.book);
      setReviews(response.data.reviews);
      
      // Check if user has already reviewed this book
      if (isAuthenticated) {
        const userReviewExists = response.data.reviews.find(
          review => review.userId._id === localStorage.getItem('userId')
        );
        setUserReview(userReviewExists);
      }
    } catch (error) {
      console.error('Error fetching book details:', error);
      toast.error('Failed to load book details');
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (rating) => {
    setReviewForm({ ...reviewForm, rating });
  };

  const handleCommentChange = (e) => {
    setReviewForm({ ...reviewForm, comment: e.target.value });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!reviewForm.rating || !reviewForm.comment.trim()) {
      toast.error('Please provide both rating and comment');
      return;
    }

    setReviewLoading(true);
    
    try {
      const response = await reviewsAPI.create({
        bookId: id,
        rating: reviewForm.rating,
        comment: reviewForm.comment.trim()
      });
      
      toast.success('Review added successfully!');
      setUserReview(response.data.review);
      setReviews([response.data.review, ...reviews]);
      setReviewForm({ rating: 0, comment: '' });
      
      // Update book rating
      fetchBookDetails();
    } catch (error) {
      console.error('Error adding review:', error);
      toast.error(error.response?.data?.message || 'Failed to add review');
    } finally {
      setReviewLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Book not found</h2>
        <Link to="/" className="btn-primary">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link 
        to="/" 
        className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Books
      </Link>

      {/* Book Details */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
            
            <div className="flex items-center space-x-4 mb-6">
              <StarRating rating={book.averageRating} size="lg" />
              <span className="text-gray-600">
                {book.totalReviews} review{book.totalReviews !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{book.description}</p>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <span className="font-semibold">{book.averageRating.toFixed(1)}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Reviews</span>
                  <span className="font-semibold">{book.totalReviews}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Form */}
      {isAuthenticated && !userReview && (
        <div className="card mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Write a Review</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating
              </label>
              <StarRating
                rating={reviewForm.rating}
                onRatingChange={handleRatingChange}
                interactive={true}
                size="lg"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                Comment
              </label>
              <textarea
                id="comment"
                value={reviewForm.comment}
                onChange={handleCommentChange}
                rows={4}
                className="input-field"
                placeholder="Share your thoughts about this book..."
                maxLength={500}
              />
              <p className="text-sm text-gray-500 mt-1">
                {reviewForm.comment.length}/500 characters
              </p>
            </div>
            
            <button
              type="submit"
              disabled={reviewLoading}
              className="btn-primary"
            >
              {reviewLoading ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      )}

      {/* User's Existing Review */}
      {userReview && (
        <div className="card mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Review</h3>
          <div className="bg-primary-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <StarRating rating={userReview.rating} size="md" />
              <span className="text-sm text-gray-500">
                {formatDate(userReview.createdAt)}
              </span>
            </div>
            <p className="text-gray-700">{userReview.comment}</p>
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          Reviews ({reviews.length})
        </h3>
        
        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-gray-400" />
                      <span className="font-medium text-gray-900">
                        {review.userId.name}
                      </span>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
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
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h4>
            <p className="text-gray-600">
              Be the first to share your thoughts about this book!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetails;

