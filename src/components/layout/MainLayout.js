import { Outlet } from "react-router-dom";
import BackToTop from "../base/backToTop";
import Footer from "./footer";
import Header from "./header";

const MainLayout = ({ setActiveName }) => {
  return (
    <>
      <Header setActiveName={setActiveName} />
      <Outlet />
      <Footer setActiveName={setActiveName} />
      <BackToTop />
    </>
  );
};

export default MainLayout;
