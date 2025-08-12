import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import scss from "./Footer.module.scss";
import NetflixSlogan from "../../ui/tagline/NetflixSlogan";

const Footer = () => {
  return (
    <footer className={scss.footer}>
      <div className="container">
        <div className={scss.footerTop}>
          <div className={scss.footerColumn}>
            <h2 className={scss.logoText}>CineVerse</h2>
            <NetflixSlogan />
          </div>

          <div className={scss.footerColumn}>
            <h3>Навигация</h3>
            <ul>
              <li>
                <a href="/films">Фильмы</a>
              </li>
              <li>
                <a href="/series">Сериалы</a>
              </li>
              <li>
                <a href="/reviews">Рецензии</a>
              </li>
              <li>
                <a href="/collections">Подборки</a>
              </li>
            </ul>
          </div>

          <div className={scss.footerColumn}>
            <h3>Контакты</h3>
            <ul>
              <li>г. Бишкек, ул. Куренкеева, 138</li>
              <li>+996 999 771 666</li>
              <li>support@cineverse.kg</li>
            </ul>
          </div>

          <div className={scss.footerColumn}>
            <h3>Подписка</h3>
            <p>Получайте новости о премьерах</p>
            <div className={scss.subscribe}>
              <input type="email" placeholder="Ваш email" />
              <button>Подписаться</button>
            </div>
            <div className={scss.socials}>
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/asskatov.v/">
                <FaInstagram />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className={scss.footerBottom}>
          <p>© 2024 CineVerse. Все права защищены.</p>
          <div className={scss.legalLinks}>
            <a href="https://aq.kg/site/privacy">Политика конфиденциальности</a>
            <a href="https://policies.google.com/terms?hl=ru">
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
