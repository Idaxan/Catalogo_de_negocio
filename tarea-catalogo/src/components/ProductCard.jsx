function ProductCard({ name, price, inStock }) {
  return (
    <article className={inStock ? 'product-card' : 'product-card product-card-unavailable'}>
      <p className="product-status">{inStock ? 'Disponible' : 'Agotado'}</p>
      <h3>{name}</h3>
      <p className="product-price">C$ {price}</p>
    </article>
  );
}

export default ProductCard;
