import { useState, useEffect, useRef } from "react";
import scss from "./TabsSwitcher.module.scss";

interface TabsSwitcherProps {
  options: string[];
  active: string;
  onSwitch: (value: string) => void;
}

const TabsSwitcher = ({ options, active, onSwitch }: TabsSwitcherProps) => {
  const [left, setLeft] = useState(0);
  const tabRef = useRef<HTMLDivElement>(null);
  const activeIndex = options.indexOf(active);

  useEffect(() => {
    if (tabRef.current) {
      const tabWidth = tabRef.current.offsetWidth / options.length;
      setLeft(activeIndex * tabWidth);
    }
  }, [activeIndex, options.length]);

  return (
    <div className={scss.tabs}>
      <div className={scss.tabItems} ref={tabRef}>
        {options.map((option) => (
          <span
            key={option}
            className={`${scss.tabItem} ${
              active === option ? scss.active : ""
            }`}
            onClick={() => onSwitch(option)}
          >
            {option}
          </span>
        ))}
        <span
          className={scss.movingBg}
          style={{
            width: `${100 / options.length}%`,
            left,
          }}
        />
      </div>
    </div>
  );
};

export default TabsSwitcher;
