import { createContext, useState } from "react";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [isFavoriteOpen, setIsFavoriteOpen] = useState();

  return (
    <FavoriteContext.Provider
      value={{ favorites, setFavorites, isFavoriteOpen, setIsFavoriteOpen }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};
