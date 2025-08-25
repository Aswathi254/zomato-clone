import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UserViewFood() {
    const [foods, setFoods] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/foods") 
          .then((res) => res.json())
          .then((data) => setFoods(data))
          .catch((err) => console.error(err));
      }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-red-500 mb-6"> Food Menu</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {foods.map((food) => (
          <div
            key={food._id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img
              src={food.image}
              alt={food.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{food.name}</h3>
              <p className="text-gray-600">{food.description}</p>
              <p className="text-red-500 font-bold">₹{food.price}</p>
              <p className="text-sm text-gray-500">
                🍴 {food.restaurant?.name || "Unknown Restaurant"}
              </p>
              <Link to="/OrderFood" className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">Order</Link>
            </div>
          </div>
        ))}
      </div>
      </div>
    )
}