import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import scss from "./ContentCarousel.module.scss";
import { useRef, useState, useEffect } from "react";
import ContentCard from "../../../card/contentCard/ContentCard";
import type { IMoviesResponse } from "../../../types/sheme";

type CarouselProps = {
  data?: IMoviesResponse;
  mediaType?: "movie" | "tv";
};

const ContentCarousel: React.FC<CarouselProps> = ({ data, mediaType }) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);

  // Получаем ширину карточки (однократно)
  useEffect(() => {
    const firstCard = document.querySelector(`.${scss.carouselCard}`);
    if (firstCard) {
      const card = firstCard as HTMLElement;
      setCardWidth(card.offsetWidth + 20); // ширина + gap
    }
  }, [data]);

  const scrollToCard = (index: number) => {
    const container = carouselRef.current;
    if (!container || !data) return;

    const containerCenter = container.offsetWidth / 2;
    const scrollPosition = index * cardWidth - containerCenter + cardWidth / 2;

    container.scrollTo({
      left: scrollPosition,
      behavior: "smooth",
    });
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!data) return;

    let newIndex = currentIndex + (direction === "left" ? -1 : 1);

    if (newIndex < 0) newIndex = 0;
    if (newIndex >= data.results.length) newIndex = data.results.length - 1;

    setCurrentIndex(newIndex);
    scrollToCard(newIndex);
  };

  return (
    <div className={scss.carousel}>
      <div className={scss.wrapper}>
        {currentIndex > 0 && (
          <IoIosArrowBack
            onClick={() => handleScroll("left")}
            className={`${scss.arrow} ${scss.left}`}
          />
        )}

        {currentIndex < (data?.results.length ?? 0) - 1 && (
          <IoIosArrowForward
            onClick={() => handleScroll("right")}
            className={`${scss.arrow} ${scss.right}`}
          />
        )}

        <div className={scss.carouselItems} ref={carouselRef}>
          {data?.results.map((item) => (
            <div className={scss.carouselCard} key={item.id}>
              <ContentCard item={item} mediaType={mediaType} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentCarousel;
