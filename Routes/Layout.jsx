import { Outlet } from "react-router-dom";
import styles from "./Layout.module.css";
import Header from "../src/Components/Layout/Header";

import Footer from '../src/Components/Layout/Footer'

function Layout() {
  return (
    <>
    <Header/>

      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer/>

    
    </>
  );
}

export default Layout;