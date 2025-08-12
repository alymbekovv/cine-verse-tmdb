import { useState } from "react";
import { useGetPopularQuery } from "../../../../api/popular";
import ContentCarousel from "../../../ui/contentCarousel/ContentCarousel";
import TabsSwitcher from "../../../ui/switchTabs/TabsSwitcher";

const Popular = () => {
  const [mediaType, setMediaType] = useState<"movie" | "tv">("movie");
  const { data: popular } = useGetPopularQuery(mediaType);

  return (
    <div className="carouselSection">
      <div className="container">
        <div className="title">
          <h1>Популярные</h1>
          <TabsSwitcher
            options={["movie", "tv"]}
            active={mediaType}
            onSwitch={(val) => setMediaType(val as "movie" | "tv")}
          />
        </div>
      </div>
      <ContentCarousel data={popular} mediaType={mediaType} />
    </div>
  );
};

export default Popular;
