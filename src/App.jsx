import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductBox from './components/ProductBox';
import PopularItems from './components/PopularItems';

function App() {
 const products = [
{
    title: "Branded Garments",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    link: "See more",
  },
  {
    title: "Health & Personal Care",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800",
    link: "See more",
  },
  {
    title: "Furniture & Decoratives",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    link: "See more",
  },
  {
    title: "Beauty & Skincare",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
    link: "See more",
  },
  {
    title: "Samsung S25 Ultra",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    link: "Shop Now",
  },
  {
    title: "Earbuds & Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    link: "See more",
  },
  {
    title: "Gaming Zone",
    image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800",
    link: "See more",
  },
  {
    title: "iPhone 17 Pro Max",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
    link: "Shop Now",
  },
  {
    title: "Books & Stationery",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
    link: "See more",
  },
  {
    title: "Home Appliances",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800",
    link: "See more",
  },
  {
    title: "Sports & Fitness",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
    link: "See more",
  },
  {
    title: "Toys & Games",
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800",
    link: "See more",
  },
];
  return (
    <>
      <Navbar />
      <Hero />

      <div className="content">
        {products.map((item, index) => (
          <ProductBox
            key={index}
            title={item.title}
            image={item.image}
            link={item.link}
          />
        ))}
      </div>

      <PopularItems />
    </>
  );
}

export default App;
