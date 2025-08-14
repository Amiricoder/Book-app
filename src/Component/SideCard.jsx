import styles from "./SideCard.module.css";
function SideCard({ data: { title, image } }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} />
      <h5>{title}</h5>
    </div>
  );
}

export default SideCard;
