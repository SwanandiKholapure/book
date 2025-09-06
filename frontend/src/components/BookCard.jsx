import React from 'react';
import { Link } from 'react-router-dom';
import { Star, User } from 'lucide-react';

const BookCard = ({ book }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
          {book.title}
        </h3>
        <div className="flex items-center text-gray-600 mb-2">
          <User className="h-4 w-4 mr-1" />
          <span className="text-sm">{book.author}</span>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {book.description}
      </p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-1">
          {renderStars(book.averageRating)}
          <span className="text-sm text-gray-600 ml-1">
            ({book.averageRating.toFixed(1)})
          </span>
        </div>
        <span className="text-sm text-gray-500">
          {book.totalReviews} review{book.totalReviews !== 1 ? 's' : ''}
        </span>
      </div>

      <Link
        to={`/book/${book._id}`}
        className="btn-primary w-full text-center block"
      >
        View Details
      </Link>
    </div>
  );
};

export default BookCard;

