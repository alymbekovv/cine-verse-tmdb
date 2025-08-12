import { useParams } from "react-router-dom";
import { useGetMovieByIdQuery } from "../../../../../api/details";
import scss from "./DetailsBanner.module.scss";
import { useGetImagesByIdQuery } from "../../../../../api/logo";
import { useGetTrailersQuery } from "../../../../../api/trailer";
import { useState } from "react";
import DetailsSkeleton from "../../../../ui/skeleton/detailsSkeleton/DetailsSkeleton";
import { CiBookmark } from "react-icons/ci";

const DetailsBanner = () => {
  const { id, type } = useParams() as { id: string; type: "movie" | "tv" };
  const { data, isLoading } = useGetMovieByIdQuery(id, type);
  const { data: imagesData } = useGetImagesByIdQuery(id);
  const { data: trailerData } = useGetTrailersQuery(id, type);

  const [openWindow, setOpenWindow] = useState(false);
  const [videoKey, setVideoKey] = useState("");

  const openModal = (key: string | undefined) => {
    if (!key) return;
    setVideoKey(key);
    setOpenWindow(true);
  };

  if (isLoading) {
    return <DetailsSkeleton />;
  }

  const trailerKey = trailerData?.results?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  )?.key;

  const logoPath = imagesData?.logos?.[0]?.file_path;
  const logoUrl = logoPath
    ? `https://image.tmdb.org/t/p/original${logoPath}`
    : null;

  const formatRuntime = (minutes: number | undefined) => {
    if (!minutes) return null;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}ч ${mins}м`;
  };

  const formatCountries = () => data?.production_countries?.[0].iso_3166_1;
  const formatGenres = () => data?.genres?.[0].name;

  return (
    <div className={scss.details}>
      <img
        src={`https://image.tmdb.org/t/p/w1920/${data?.backdrop_path}`}
        alt=""
        className={scss.bgImage}
      />
      <div className={scss.overlay}>
        <div className={scss.content}>
          {logoUrl ? (
            <img src={logoUrl} alt={data?.title} className={scss.logoImage} />
          ) : (
            <h2>{data?.title || data?.name}</h2>
          )}

          {data?.original_title ? <h3>{data.original_title}</h3> : null}
          {data?.tagline ? (
            <span className={scss.tagline}>{data.tagline}</span>
          ) : null}

          <div className={scss.ratings}>
            <span className={scss.rating}>
              {data?.vote_average?.toFixed(1)}
            </span>
            <span>{data?.release_date || data?.first_air_date}</span>
            {data?.runtime ? <span>{formatRuntime(data.runtime)}</span> : null}
            {formatGenres() && <span>{formatGenres()}</span>}
            {formatCountries() && <span>{formatCountries()}</span>}
          </div>

          <div className={scss.buttons}>
            <button
              onClick={() => openModal(trailerKey)}
              className={scss.trailer}
            >
              Смотреть трейлер
            </button>

            <button className={scss.favorite}>
              <CiBookmark />
            </button>
          </div>
          {openWindow && videoKey && (
            <div
              className={scss.modalOverlay}
              onClick={() => setOpenWindow(false)}
            >
              <div
                className={scss.modalContent}
                onClick={(e) => e.stopPropagation()}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailsBanner;
