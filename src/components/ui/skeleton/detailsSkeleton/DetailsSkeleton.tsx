import scss from "./DetailsSkeleton.module.scss";

const DetailsSkeleton = () => {
  return (
    <div className={scss.details}>
      <div className={scss.content}>
        <div className={`${scss.titleSkeleton} ${scss.skeleton}`} />

        <div className={`${scss.taglineSkeleton} ${scss.skeleton}`} />

        <div className={scss.metaSkeleton}>
          <span className={`${scss.ratingSkeleton} ${scss.skeleton}`} />
        </div>
        <div className={scss.buttons}>
          <div className={`${scss.buttonSkeleton} ${scss.skeleton}`} />
          <div className={`${scss.buttonFollow} ${scss.skeleton}`} />
        </div>
      </div>
    </div>
  );
};

export default DetailsSkeleton;
