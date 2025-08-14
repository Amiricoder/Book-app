import { useState } from "react";
import { GoHeartFill } from "react-icons/go";

import styles from "./BookCard.module.css";
function BookCard({ data, handelLikeList }) {
  const { id, title, image, language, pages, author } = data;
  const [like, setLike] = useState(false);
  const likeHandeler = () => {
    handelLikeList(data, like);
    setLike((like) => !like);
  };

  return (
    <div className={styles.card}>
      <img src={image} alt={title} />
      <div className={styles.info}>
        <h3>{title}</h3>
        <p>{author}</p>
        <div>
          <span>{language}</span>
          <span>{pages} pages</span>
        </div>
      </div>
      <button onClick={likeHandeler}>
        <GoHeartFill color={like ? "red" : "white"} fontSize="1.8rem" />
      </button>
    </div>
  );
}

export default BookCard;
