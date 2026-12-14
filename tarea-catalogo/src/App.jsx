import './App.css';
import cheesePhoto from './assets/queso-fresco.jpg';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';

function App() {
  return (
    <>
      <Header businessName="Lácteos San Antonio" isOpen={true} />

      <main className="page-width">
        <section className="hero" aria-labelledby="featured-title">
          <div className="hero-copy">
            <p className="hero-label">Producto destacado</p>
            <h2 id="featured-title">Queso fresco</h2>
            <p className="hero-price">C$ 100 por libra</p>
            <a className="catalog-link" href="#productos">Ver productos <span aria-hidden="true">↓</span></a>
          </div>
          <img className="hero-image" src={cheesePhoto} alt="Queso fresco en una tabla de servir" />
        </section>

        <section className="catalog" id="productos" aria-labelledby="catalog-title">
          <h2 id="catalog-title">Nuestros productos</h2>
          <div className="product-grid">
            <ProductCard name="Queso fresco" price={100} inStock={true} />
            <ProductCard name="Queso ahumado" price={120} inStock={true} />
            <ProductCard name="Quesillo" price={150} inStock={false} />
            <ProductCard name="Queso seco" price={110} inStock={true} />
            <ProductCard name="Queso para freír" price={110} inStock={true} />
            <ProductCard name="Queso mozzarella" price={120} inStock={false} />
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
