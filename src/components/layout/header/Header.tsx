import { useState } from "react";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import scss from "./Header.module.scss";
import SearchModal from "../../pages/searchPage/SearchModal";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className={scss.header}>
        <div className="container">
          <div className={scss.content}>
            <Link to="/" className={scss.logo}>
              <span className={scss.logoRed}>CineVerse</span>
            </Link>

            <div
              className={`${scss.navWrapper} ${
                isMenuOpen ? scss.mobileActive : ""
              }`}
            >
              <nav className={scss.nav}>
                <ul className={scss.navLinks}>
                  <li>
                    <Link to="/movies" className={scss.navLink}>
                      Фильмы
                    </Link>
                  </li>
                  <li>
                    <Link to="/series" className={scss.navLink}>
                      Сериалы
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections" className={scss.navLink}>
                      Подборки
                    </Link>
                  </li>
                  <li>
                    <Link to="/trending" className={scss.navLink}>
                      Топ
                    </Link>
                  </li>
                </ul>
              </nav>

              <div className={scss.actions}>
                <button
                  className={scss.searchButton}
                  onClick={() => setOpen(true)}
                  aria-label="Поиск"
                >
                  <CiSearch className={scss.searchIcon} />
                </button>
                <button className={scss.authButton}>
                  <FaRegUser className={scss.userIcon} />
                  <span>Войти</span>
                </button>
              </div>
            </div>

            <button
              className={`${scss.burger} ${isMenuOpen ? scss.active : ""}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Меню"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {open && <SearchModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default Header;
