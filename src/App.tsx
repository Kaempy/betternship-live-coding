import './App.css';
import Cart from './components/Cart';
import ProductList from './components/ProductList';
import ProductProvider from './context/product-ctx';

function App() {
  return (
    <ProductProvider>
      <ProductList />
      <Cart />
    </ProductProvider>
  );
}

export default App;
