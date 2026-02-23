import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

export default function Home() {
  const products = [
    {
      name: "Burger",
      price: 120,
      image: "https://source.unsplash.com/300x200/?burger"
    },
    {
      name: "Toothpaste",
      price: 80,
      image: "https://source.unsplash.com/300x200/?toothpaste"
    },
    {
      name: "Milk",
      price: 60,
      image: "https://source.unsplash.com/300x200/?milk"
    }
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <CategorySection />

      <div className="px-6 py-10">
        <h2 className="text-2xl font-bold mb-6">Popular Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}