import Section1 from "../components/Section1/Section1";
import Section2 from "../components/Section2/Content1.jsx";

const Home = () => {
  const shoes = [
    {
      name: "Nike Air Max",
      image:
        "https://img.freepik.com/premium-photo/sport-shoe_920207-14490.jpg",
    },
    {
      name: "Adidas Running Shoes",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5",
    },
    {
      name: "Puma Sneakers",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    },
    {
      name: "New Balance Shoes",
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3",
    },
  ];
  return (
    <div>
      <div className="bg-white w-full h-auto p-4">
        <Section1 shoes={shoes} />
        <Section2 />
      </div>
    </div>
  );
};

export default Home;
