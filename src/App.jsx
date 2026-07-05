import { useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import styles from "./App.module.css";


function App() {

  // 商品データ（あとで自由に増やせます）
  const products = [
    { id: 1, name: "Tシャツ", price: 2980, stock: 12 },
    { id: 2, name: "マグカップ", price: 1200, stock: 0 },
    { id: 3, name: "ステッカー", price: 400, stock: 88 },
    { id: 4, name: "ズボン", price: 4980, stock: 7 },
    { id: 5, name: "靴下", price: 300, stock: 2 },
    { id: 6, name: "帽子", price: 2500, stock: 3 },
    { id: 7, name: "手袋", price: 1500, stock: 0 },
    { id: 8, name: "コースター", price: 800, stock: 5 },
  ];

  return (
    <>
      <h1>React</h1>
      <div className={styles.list}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          stock={product.stock}
        />
      ))}
      </div>
    </>
  );
}

export default App;