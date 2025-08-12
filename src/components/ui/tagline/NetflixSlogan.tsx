import { FiAward } from "react-icons/fi";
import { GiPopcorn } from "react-icons/gi";
import { useState } from "react";
import scss from "./NetflixSlogan.module.scss";

const NetflixSlogan = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={scss.sloganBlock}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={scss.mainText}>
        <FiAward className={scss.icon} />
        <span className={scss.textPart}>Netflix</span>
        <span className={`${scss.textPart} ${isHovered ? scss.glitch : ""}`}>
          отдыхает
        </span>
      </div>

      <div className={`${scss.subText} ${isHovered ? scss.visible : ""}`}>
        <GiPopcorn className={scss.popcornIcon} />
        <span>Когда вы включаете CineVerse</span>
        <div className={scss.sparkles}>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={scss.sparkle}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default NetflixSlogan;
