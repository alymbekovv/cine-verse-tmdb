import scss from "./MoviesCardSkeleton.module.scss";
const MoviesCardSkeleton = () => {
  return (
    <div className={scss.card}>
      <div className={`${scss.poster} ${scss.skeleton}`} />
      <div className={scss.wrapper}>
        <div className={`${scss.rating} ${scss.skeleton}`} />
        <div className={`${scss.title} ${scss.skeleton}`} />
      </div>
      <div className={`${scss.date} ${scss.skeleton}`} />
    </div>
  );
};

export default MoviesCardSkeleton;
