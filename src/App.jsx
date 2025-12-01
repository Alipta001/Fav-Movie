import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Home from "./component/home";
import Favourites from "./component/favourites";

function App() {
  const [curFavIds, setFavIds] = useState([]);
  const [curData, setData] = useState([]);

  useEffect(()=>{
     if (curFavIds.length > 0) {
    localStorage.setItem("favIds", JSON.stringify(curFavIds));
  }
  
     /* localStorage.setItem("favIds", JSON.stringify(curFavIds)); */
   },[curFavIds])



  async function getData() {
    try {
      const data = await axios.get("https://api.tvmaze.com/shows");
      setData(data.data);
      console.log(data);
    } catch {
      console.log("Server Error");
    }
  }
  useEffect(() => {
    getData();
  }, []);


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              curFavIds={curFavIds}
              setFavIds={setFavIds}
              curData={curData}
            />
          }
        />
        <Route
          path="/favourites"
          element={<Favourites curData={curData} curFavIds={curFavIds} setFavIds={setFavIds}/>}
        />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
