import { useState } from "react";
import { useGetTrendingQuery } from "../../../../api/trending";
import Carousel from "../../../ui/carousel/Carousel";
import type { IMoviesResponse } from "../../../../types/sheme";
import TabsSwitcher from "../../../ui/switchTabs/TabsSwitcher";

const Trending = () => {
  const [switchDate, setSwitchDate] = useState<"day" | "week">("day");
  const { data: trending } = useGetTrendingQuery(switchDate);

  return (
    <div className="carouselSection">
      <div className="container">
        <div className="title">
          <h1>Cейчас в тренде</h1>
          <TabsSwitcher
            options={["day", "week"]}
            active={switchDate}
            onSwitch={(val) => setSwitchDate(val as "day" | "week")}
          />
        </div>
      </div>
      <Carousel data={trending as IMoviesResponse} />
    </div>
  );
};

export default Trending;
