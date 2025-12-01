
import React, { useEffect, useState } from "react";
import styles from "./movie.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./navbar";
export default function Favourites({ curData, setFavIds }) {

 const favIds = JSON.parse(localStorage.getItem("favIds")) || [];

  const removeFavIds = (id) =>{
    console.log(id)
    setFavIds(prev=>{
     const updatedFavIds = prev.includes(id)? prev.filter((ids)=> ids!==id): [...prev,id]
    localStorage.setItem("favIds", JSON.stringify(updatedFavIds));
    return updatedFavIds
  })
  } 
const clearAll = ()=>{
  console.log("re render")
   setFavIds([])
   localStorage.clear()
}

  return (
    <>
      <div className={`${styles.page}`}>
        <Navbar />
        <h1 className={`${styles.heading} ${styles.gap}`}>
          🎬 Favourite Movie's
        </h1>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {curData.map(
              (
                item //card starts
              ) =>
                favIds.includes(item.id) && (
                  <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>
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
                        <div className={`${styles.removeBtn}`}>
                          <button onClick={()=>removeFavIds(item.id)}>Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
                
            )}
            
          </div>
          {favIds.length>0 && (
            <div className={`${styles.clearAllBtn}`}>
              <button onClick={clearAll}>Clear All</button>
            </div>
          )}
          {favIds.length==0 && (
            <div className={`${styles.emptyMessage}`}>Your list is empty</div>
          )}
          
        </div>
      </div>
    </>
  );
}
