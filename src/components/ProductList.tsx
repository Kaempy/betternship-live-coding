import { useProductCtx } from '../context/product-ctx';
import ProductItem from './ProductItem';

const ProductList = () => {
  const { products } = useProductCtx();
  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductItem key={product.key} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
