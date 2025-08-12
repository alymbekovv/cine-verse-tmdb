import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import scss from "./Carousel.module.scss";
import { useRef, useState, useEffect } from "react";
import type { IMovieItem, IMoviesResponse } from "../../../types/sheme";
import MoviesCard from "../../../card/moviesCard/MoviesCard";
import MoviesCardSkeleton from "../skeleton/cardSkeleton/MoviesCardSkeleton";

type CarouselProps = {
  data?: IMoviesResponse;
  mediaType?: "movie" | "tv";
};

const Carousel: React.FC<CarouselProps> = ({ data, mediaType }) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [delayedData, setDelayedData] = useState<IMoviesResponse | null>(null);
  const [delayedLoading, setDelayedLoading] = useState(true);

  useEffect(() => {
    if (!data) return;

    setDelayedLoading(true);

    const timer = setTimeout(() => {
      setDelayedData(data);
      setDelayedLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, [data]);

  const scroll = (direction: "left" | "right") => {
    const container = carouselRef.current;
    if (!container) return;

    const offset = container.offsetWidth + 20;
    const scrollAmount =
      direction === "left"
        ? container.scrollLeft - offset
        : container.scrollLeft + offset;

    container.scrollTo({ left: scrollAmount, behavior: "smooth" });
  };

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const updateScroll = () => {
      const { scrollLeft, clientWidth, scrollWidth } = container;
      setCanScrollLeft(scrollLeft > +1);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    };

    updateScroll();

    container.addEventListener("scroll", updateScroll);
    window.addEventListener("resize", updateScroll);

    return () => {
      container.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div className={scss.carousel}>
      <div className={scss.wrapper}>
        {canScrollLeft && (
          <IoIosArrowBack
            onClick={() => scroll("left")}
            className={`${scss.arrow} ${scss.left}`}
          />
        )}

        {canScrollRight && (
          <IoIosArrowForward
            onClick={() => scroll("right")}
            className={`${scss.arrow} ${scss.right}`}
          />
        )}
        <div className="container">
          <div className={scss.carouselItems} ref={carouselRef}>
            {delayedLoading
              ? [...Array(10)].map((_, i) => <MoviesCardSkeleton key={i} />)
              : delayedData?.results.map((item: IMovieItem) => (
                  <MoviesCard key={item.id} item={item} mediaType={mediaType} />
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
