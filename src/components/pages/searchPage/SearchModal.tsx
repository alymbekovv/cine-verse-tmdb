import { useEffect, useRef, useState } from "react";
import scss from "./SearchModal.module.scss";
import { IoClose } from "react-icons/io5";
import { useGetSearchQuery } from "../../../api/search";
import MoviesCard from "../../../card/moviesCard/MoviesCard";
import SearchLoader from "../../ui/searchLoader/SearchLoader";
import type { IMovieItem } from "../../../types/sheme";

interface Props {
  onClose: () => void;
}

const SearchModal = ({ onClose }: Props) => {
  const [query, setQuery] = useState("");
  const { data, isLoading } = useGetSearchQuery(query);
  const [isClosing, setIsClosing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isClosing]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  return (
    <div className={`${scss.modal} ${isClosing ? scss.closing : ""}`}>
      <div className="container">
        <div className={scss.backdrop} onClick={handleClose}></div>

        <div className={scss.title}>
          <h2>Поиск</h2>
          <IoClose className={scss.closeIcon} onClick={handleClose} />
        </div>

        <div className={scss.content}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Введите название фильма"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {isLoading && <SearchLoader />}

          {!isLoading && data?.results.length === 0 && query.length > 0 && (
            <p className={scss.notFound}>Ничего не найдено</p>
          )}

          <div className={scss.results}>
            {data?.results.map((item: IMovieItem) =>
              item.media_type === "movie" || item.media_type === "tv" ? (
                <MoviesCard onClose={onClose} key={item.id} item={item} />
              ) : null
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
