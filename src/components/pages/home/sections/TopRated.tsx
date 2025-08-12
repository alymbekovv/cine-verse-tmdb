import { useState } from "react";
import { useGetTopRatedQuery } from "../../../../api/topRated";
import Carousel from "../../../ui/carousel/Carousel";
import TabsSwitcher from "../../../ui/switchTabs/TabsSwitcher";

const TopRated = () => {
  const [mediaType, setMediaType] = useState<"movie" | "tv">("movie");
  const { data: topRated } = useGetTopRatedQuery(mediaType);

  return (
    <div className="carouselSection">
      <div className="container">
        <div className="title">
          <h1>Лидеры рейтингов </h1>
          <TabsSwitcher
            options={["movie", "tv"]}
            active={mediaType}
            onSwitch={(val) => setMediaType(val as "movie" | "tv")}
          />
        </div>
      </div>
      <Carousel data={topRated} mediaType={mediaType} />
    </div>
  );
};

export default TopRated;
