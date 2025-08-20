import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCats } from "../features/catSlice";

function CatImages({ side }) {
  const dispatch = useDispatch();
  const { images, loading } = useSelector((state) => state.cats);

  useEffect(() => {
    dispatch(fetchCats());
  }, [dispatch]);

  const catsToShow = side === "left" ? images.slice(0, 5) : images.slice(5, 10);

  return (
    <div className="flex flex-col gap-2 items-center">
      {loading && <div>Loading cats...</div>}
      {catsToShow.map((cat) => (
        <img
          key={cat.id}
          src={cat.url}
          alt="cat"
          style={{ width: "60px", height: "60px", borderRadius: "50%" }}
        />
      ))}
    </div>
  );
}

export default CatImages;
