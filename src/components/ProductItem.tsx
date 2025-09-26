import { useProductCtx } from '../context/product-ctx';
import type { Product } from '../types/product';

const ProductItem = ({ product }: { product: Product }) => {
  const { addToCart } = useProductCtx();

  return (
    <div className="product-item">
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductItem;
