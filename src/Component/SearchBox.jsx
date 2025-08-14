import { FcSearch } from "react-icons/fc";
import styles from "../Component/SearchBox.module.css";
function SearchBox({ search, setSearch, searchHandeler }) {
  return (
    <div className={styles.search}>
      <input
        type="text"
        name="search"
        id="search"
        placeholder="Search title"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLocaleLowerCase())}
      />
      <button onClick={searchHandeler}>
        <FcSearch />
      </button>
    </div>
  );
}

export default SearchBox;
