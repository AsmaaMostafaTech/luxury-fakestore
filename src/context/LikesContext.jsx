import { createContext, useState } from "react";

export const LikesContext = createContext();

export function LikesProvider({ children }) {
  const [likes, setLikes] = useState([]);

  const toggleLike = (product) => {
    const exists = likes.find(item => item.id === product.id);

    if (exists) {
      setLikes(likes.filter(item => item.id !== product.id));
    } else {
      setLikes([...likes, product]);
    }
  };

  return (
    <LikesContext.Provider value={{ likes, toggleLike }}>
      {children}
    </LikesContext.Provider>
  );
}
