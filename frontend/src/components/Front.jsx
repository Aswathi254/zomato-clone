import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
const navigate = useNavigate();


  const categories = [
    { name: "Pizza", img: "/pizza.jpg" },
    { name: "Biriyani", img: "/biriyani.jpeg" },
    { name: "Burgers", img: "/burger.jpg" },
    { name: "Snacks", img: "/snacks.jpg" },
    { name: "Desserts", img: "/desserts.jpg" },
    { name: "Smoothy", img: "/smoothy.jpg" },
  ];

  const restaurants = [
    { name: "Jamalis", img: "/jamalis.jpg", rating: "⭐ 4.5" },
    { name: "Al- Razi", img: "/alrazi.jpg", rating: "⭐ 4.2" },
    { name: "Dongtos", img: "/dongtos.jpg", rating: "⭐ 4.8" },
  ];

  return (
    <div className="w-full">
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Navbar */}
      <header className="w-full bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-500">FoodieHub</h1>
        <nav className="space-x-6">
          <a href="#" className="text-gray-600 hover:text-red-500">Home</a>
          <a href="/ViewRestaurant" className="text-gray-600 hover:text-red-500">Restaurants</a>
          <a href="/UserViewFood" className="text-gray-600 hover:text-red-500">Foods</a>
        </nav>
        <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600" onClick={() => navigate("authorization")}>
          Login
        </button>
      </header>

      {/* Hero Section */}
      <section className="w-full bg-red-100 py-20 text-center"style={{ backgroundImage: "url('/')" }}>
        <h2 className="text-5xl font-bold mb-6">Discover the best food near you</h2>
        <p className="text-gray-600 mb-8">
          From street food to luxury dining, find and order from top restaurants
        </p>
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="Search for restaurants or cuisines..."
            className="border p-3 rounded-l-lg w-1/2"
          />
          <button className="bg-red-500 text-white px-6 rounded-r-lg hover:bg-red-600">
            Search
          </button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="p-12 w-full">
        <h3 className="text-2xl font-bold mb-6 text-center">What's on your mind?</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {categories.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl shadow hover:scale-105 transition cursor-pointer"
               onClick={() => navigate(`/category/${item.name.toLowerCase()}`)}
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-32 object-cover rounded-t-xl"
              />
              <p className="p-2 text-center font-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="p-12 bg-gray-100">
        <h3 className="text-2xl font-bold mb-6 text-center">Popular Restaurants</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {restaurants.map((res, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:scale-105 transition overflow-hidden"
              onClick={() => navigate(`/restaurant/${index}`)}
            >
              <img
                src={res.img}
                alt={res.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h4 className="text-lg font-semibold">{res.name}</h4>
                <p className="text-gray-600">Cuisine • Location</p>
                <span className="text-yellow-500 font-bold">{res.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>© 2025 FoodieHub. Built with crave for food lovers.</p>
      </footer>
    </div>
    </div>
  );
}
