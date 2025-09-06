import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, onRatingChange, interactive = false, size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };

  const handleStarClick = (starRating) => {
    if (interactive && onRatingChange) {
      onRatingChange(starRating);
    }
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      let starClass = `${sizeClasses[size]} text-gray-300`;
      
      if (i <= fullStars) {
        starClass = `${sizeClasses[size]} fill-yellow-400 text-yellow-400`;
      } else if (i === fullStars + 1 && hasHalfStar) {
        starClass = `${sizeClasses[size]} fill-yellow-400/50 text-yellow-400`;
      }

      if (interactive) {
        starClass += ' cursor-pointer hover:scale-110 transition-transform';
      }

      stars.push(
        <Star
          key={i}
          className={starClass}
          onClick={() => handleStarClick(i)}
        />
      );
    }

    return stars;
  };

  return (
    <div className={`flex items-center space-x-1 ${interactive ? 'select-none' : ''}`}>
      {renderStars()}
      {!interactive && (
        <span className="text-sm text-gray-600 ml-1">
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

export default StarRating;

