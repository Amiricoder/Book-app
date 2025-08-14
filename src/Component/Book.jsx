import { useState } from "react";
import { books as bookData } from "../constants/mockData";
import BookCard from "./BookCard";
import SideCard from "./SideCard";

import styles from "../Component/Book.module.css";
import SearchBox from "./SearchBox";

function Book() {
  const [books,setBooks] = useState(bookData)
  const [liked, setLiked] = useState([]);
  const [search,setSearch] = useState([]);

  const handelLikeList = (book, status) => {
    if (status) {
      const newLikedlist = liked.filter((i) => i.id !== book.id);
      setLiked(newLikedlist);
    } else {
      setLiked((liked) => [...liked, book]);
    }
  };

  const searchHandeler = ()=>{
    if(search){
      const newBook = bookData.filter(book=>book.title.toLocaleLowerCase().includes(search));
      setBooks(newBook);
    }else{
      setBooks(bookData);
    }
  }
  return (
    <>
      <SearchBox search={search} setSearch={setSearch} searchHandeler={searchHandeler} />
      <div className={styles.container}>
        <div className={styles.cards}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              data={book}
              handelLikeList={handelLikeList}
            />
          ))}
        </div>
        {liked.length ? (
          <div className={styles.favorite}>
            <h4>Favorite</h4>
            {liked.map((book) => (
              <SideCard key={book.id} data={book} />
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}

export default Book;
