const RatingStars = ({ rating = 0, count }) => {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div className="rating-stars" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        if (rounded >= star) return <i key={star} className="fa-solid fa-star" />;
        if (rounded >= star - 0.5) return <i key={star} className="fa-solid fa-star-half-stroke" />;
        return <i key={star} className="fa-regular fa-star" />;
      })}
      {count !== undefined && <span className="rating-stars-count">({count})</span>}
    </div>
  );
};

export default RatingStars;
