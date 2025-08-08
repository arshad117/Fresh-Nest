import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const CheckoutSuccess = () => {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-green-100 rounded-full p-4 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">Order Placed Successfully!</h1>
      <p className="text-gray-600 text-center mb-8 max-w-md">
        Thank you for your purchase. Your order has been received and is being processed. 
        You will receive an email confirmation shortly.
      </p>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        <div className="border-t border-b py-4 mb-4">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Order Number:</span>
            <span className="font-medium">#FN{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Date:</span>
            <span className="font-medium">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Status:</span>
            <span className="font-medium text-green-600">Processing</span>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Estimated Delivery:</span>
          <span className="font-medium">
            {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()} - 
            {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
        {/* In a real app, this would link to an order tracking page */}
        <Link to="/" className="btn btn-secondary">
          Track Order
        </Link>
      </div>
    </div>
  );
};

export default CheckoutSuccess;