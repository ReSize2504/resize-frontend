import "./ProductCard.css";

export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      <img src={item.image_url} alt={item.title} />

      <div className="product-info">
        <p className="price">{item.price} ₪</p>
        <p className="title">{item.title}</p>
      </div>
    </div>
  );
}
