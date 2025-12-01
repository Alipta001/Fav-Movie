import React, { useEffect } from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./movie.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import Navbar from "./navbar";

function Home({ curData, setFavIds, curFavIds }) {
  const [curRead, setRead] = useState(20);

  const favOpertaion = (id) => {
    console.log(id);
    setFavIds((prev) =>
      prev.includes(id) ? prev.filter((ids) => ids !== id) : [...prev, id]
    );
  };
 /* useEffect(() => {
   const favIds = JSON.parse(localStorage.getItem("favIds")) || [];
   setFavIds(favIds); 
 }, []);*/
/*   useEffect(()=>{
     if (curFavIds.length == 0) {
    setFavIds(0)
  }
   },[curFavIds]) 
 */
 

  return (
    <>
      <div className={`${styles.page}`}>
        {/* <nav className={`navbar navbar-light ${styles.navbar}`}>
          <div class="container-fluid d-flex justify-content-between">
            <div className="left">
              <a className="navbar-brand" href="#">
                Home
              </a>
              <a className="navbar-brand" href="#">
                Search
              </a>
              <a className="navbar-brand" href="#">
                Watchlist
              </a>
            </div>
            <div className="right">
              <a className="navbar-brand" href="">Login</a>
            </div>
          </div>
        </nav> */}
        <Navbar />

        <h1 className={`${styles.heading} ${styles.gap}`}>🎬 Movie Explorer</h1>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {curData.slice(0, curRead).map(
              (
                item //card starts
              ) => (
                <div className="col-lg-3 col-md-4 col-6" key={item.id}>
                  <div className={styles.card}>
                    <div className={styles.imgWrapper}>
                      <img src={item.image?.medium} alt={item.name} />
                    </div>
                    <div className={styles.cardBody}>
                      <h5 className={styles.title}>{item.name}</h5>
                      <p
                        className={styles.text}
                        dangerouslySetInnerHTML={{ __html: item.summary }}
                      />
                      <div className={`${styles.favBtn}`}>
                        <button
                          key={item.id}
                          className={`${
                            curFavIds.includes(item.id)
                              ? styles.activeBtn
                              : styles.btn
                          }`}
                          onClick={() => favOpertaion(item.id)}
                        >
                          Favourite{" "}
                        </button>
                        <FontAwesomeIcon
                          icon={regularHeart}
                          className={`${
                            curFavIds.includes(item.id)
                              ? styles.activeBtn
                              : styles.loveBtn
                          }`}
                          onClick={() => favOpertaion(item.id)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
          <div className="d-flex justify-content-center mt-4">
            <button
              className={styles.readMoreBtn}
              onClick={() => setRead(curRead + 10)}
            >
              Read More
            </button>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
            {/* Left side: Copyright */}
            <div className={styles.left}>
              © 2025 YourWebsite. All Rights Reserved.
            </div>

            {/* Center: Links */}
            <div className={styles.center}>
              <a href="#" className={styles.footerLink}>
                Privacy Policy
              </a>
              <a href="#" className={styles.footerLink}>
                Terms of Service
              </a>
              <a href="#" className={styles.footerLink}>
                Contact
              </a>
            </div>

            {/* Right: Social icons */}
            <div className={styles.right}>
              <a href="#" className={styles.social}>
                🌐
              </a>
              <a href="#" className={styles.social}>
                🐦
              </a>
              <a href="#" className={styles.social}>
                📸
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
export default Home;
