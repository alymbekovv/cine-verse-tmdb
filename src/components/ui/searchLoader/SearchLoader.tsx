import scss from "./SearchLoader.module.scss";
const SearchLoader = () => {
  return (
    <div className={scss.leader_parent}>
      <div className={scss.loader}></div>;
    </div>
  );
};

export default SearchLoader;
