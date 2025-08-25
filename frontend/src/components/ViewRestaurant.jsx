import React, { useEffect, useState } from "react";

export default function ViewRestaurant() {
    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/restaurants") 
          .then((res) => res.json())
          .then((data) => setRestaurants(data))
          .catch((err) => console.error(err));
      }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-red-500 mb-6"> Restaurant Menu</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant._id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{restaurant.name}</h3>
              <p className="text-gray-600">{restaurant.description}</p>
              <p className="text-gray-600 mb-2">{restaurant.location}</p>
              <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
              <p className="text-yellow-500 font-bold">⭐{restaurant.rating}</p>
            </div>
          </div>
        ))}
      </div>
      </div>
    )
}