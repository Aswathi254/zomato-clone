import { Link } from "react-router-dom";

export default function OrderFood() {

  return (
    <div className="min-h-screen bg-gray-50 p-12">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">Your food will deliver soon...🍔</h1>
          
          <hr className="my-4" />

          <h2 className="text-xl font-semibold mb-2">Thankyou for orderingg...</h2>
          <p className="text-gray-700">
            What most people don't realize is that FOOD is not just calories; it's information. It actually contains messages that connect to every cell in the body...So, Happy Eating...
          </p>

          <Link to="/" className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
