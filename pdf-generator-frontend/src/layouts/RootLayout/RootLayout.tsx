
import { NavLink, Outlet, type NavLinkProps } from "react-router";
import brothersLogo from "../../assets/brothersLogo.svg";
import copartLogo from "../../assets/copartLogo.png";
import { ToastContainer } from "react-toastify";

import styles from "./RootLayout.module.css";

const activeNavLinkFn: NavLinkProps["className"] = ({ isActive }) =>
  `${styles.tab} ${isActive ? styles.active : ""}`;

function RootLayout() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <main className={styles.content}>
          <nav className={styles.nav}>
            <NavLink to="brothers" className={activeNavLinkFn}>
              <img src={brothersLogo} alt="brothersLogo" />
            </NavLink>
            <NavLink to="copart" className={activeNavLinkFn}>
              <img src={copartLogo} alt="copartLogo" />
            </NavLink>
          </nav>

          <Outlet />
        </main>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export { RootLayout };
