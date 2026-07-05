import styles from "./NewproductList.module.css";
import { Package } from "lucide-react";
import PriceTag from "./PriceTag";
import CategoryTag from "./CategoryTag";
import StatusBadge from "./StatusBadge";

const NewproductList = ({ name, price, stock, category }) => {
  return (
    <div className={styles.item}>
      <h3 className={styles.name}>
        <Package size={18} /> {name}
      </h3>
      <CategoryTag label={category} />
      <PriceTag price={price} />
      <StatusBadge stock={stock} />
    </div>
  );
};

export default NewproductList;
