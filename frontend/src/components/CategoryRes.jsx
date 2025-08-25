import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function CategoryRes({ restaurants }) {
  const { id } = useParams();
  const restaurant = restaurants[id];  // get restaurant by index

  if (!restaurant) {
    return <h2 className="text-center text-2xl mt-20">Restaurant not found</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-12">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <img
          src={restaurant.img}
          alt={restaurant.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-gray-600 mb-2">Cuisine • Location</p>
          <span className="text-yellow-500 font-bold text-lg">{restaurant.rating}</span>

          <hr className="my-4" />

          <h2 className="text-xl font-semibold mb-2">About</h2>
          <p className="text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. This is where you can
            add restaurant details like address, opening hours, menu highlights, etc.
          </p>
          <Link to="/" className="btn btn-danger">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
