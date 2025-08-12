import Header from "./header/Header";
import Footer from "./footer/Footer";
import scss from "./LayoutSite.module.scss";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../ui/scrollToTop/ScrollToTop";
const LayoutSite = () => {
  return (
    <div className={scss.layout}>
      <ScrollToTop/>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default LayoutSite;
