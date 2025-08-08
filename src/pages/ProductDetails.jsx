import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getSellerForProduct, getProductsByCategory } from '../data/mockData';
import { useCart } from '../contexts/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [seller, setSeller] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    // Reset state when product ID changes
    setIsLoading(true);
    setProduct(null);
    setSeller(null);
    setRelatedProducts([]);
    setQuantity(1);

    // Fetch product details
    const productId = parseInt(id);
    const fetchedProduct = getProductById(productId);

    if (fetchedProduct) {
      setProduct(fetchedProduct);

      // Fetch seller information
      const productSeller = getSellerForProduct(productId);
      setSeller(productSeller);

      // Fetch related products (same category)
      const related = getProductsByCategory(fetchedProduct.category_id)
        .filter(p => p.id !== productId)
        .slice(0, 4);
      setRelatedProducts(related);
    }

    setIsLoading(false);
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= (product?.stock || 10)) {
      setQuantity(value);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    if (quantity < (product?.stock || 10)) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product.id, quantity);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm mb-6">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <Link to="/" className="text-gray-500 hover:text-primary">Home</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </li>
          <li className="flex items-center">
            <Link to="/products" className="text-gray-500 hover:text-primary">Products</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </li>
          <li className="text-gray-700 font-medium">{product.name}</li>
        </ol>
      </nav>

      {/* Product Details */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          {/* Product Image */}
          <div className="md:w-2/5 p-6">
            <img 
              src={product.image.replace('.jpg', '.svg')} 
              alt={product.name} 
              className="w-full h-auto rounded-lg"
            />
            <div className="grid grid-cols-4 gap-2 mt-4">
              <img 
                src={product.image.replace('.jpg', '.svg')} 
                alt={product.name} 
                className="w-full h-16 object-cover rounded border-2 border-primary cursor-pointer"
              />
              <div className="w-full h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">
                No Image
              </div>
              <div className="w-full h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">
                No Image
              </div>
              <div className="w-full h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">
                No Image
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-3/5 p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
            
            {/* Ratings */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 ml-2">(29 reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-4">
              <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
              <span className="text-gray-500 ml-2">/ {product.unit}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6">{product.description}</p>

            {/* Seller Info */}
            {seller && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Seller Information</h3>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="font-medium">{seller.name}</p>
                  <p className="text-sm text-gray-600">{seller.description}</p>
                </div>
              </div>
            )}

            {/* Stock & Expiry */}
            <div className="flex flex-wrap mb-6">
              <div className="w-full sm:w-1/2 mb-2">
                <span className="text-gray-600">Availability:</span>
                <span className={`ml-2 font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </span>
              </div>
              <div className="w-full sm:w-1/2 mb-2">
                <span className="text-gray-600">Expiry Date:</span>
                <span className="ml-2 font-medium">{product.expiry_date}</span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label htmlFor="quantity" className="block text-gray-600 mb-2">Quantity</label>
              <div className="flex">
                <button 
                  onClick={decreaseQuantity}
                  className="bg-gray-200 px-3 py-2 rounded-l-md hover:bg-gray-300"
                >
                  -
                </button>
                <input 
                  type="number" 
                  id="quantity" 
                  value={quantity} 
                  onChange={handleQuantityChange}
                  min="1" 
                  max={product.stock} 
                  className="w-16 text-center border-t border-b border-gray-300 py-2"
                />
                <button 
                  onClick={increaseQuantity}
                  className="bg-gray-200 px-3 py-2 rounded-r-md hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-3 rounded-md font-medium ${product.stock > 0 ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>

        {/* Additional Information Tabs */}
        <div className="border-t border-gray-200 px-6 py-6">
          <div className="flex border-b">
            <button className="px-4 py-2 font-medium text-primary border-b-2 border-primary">
              Description
            </button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-800">
              Specifications
            </button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-800">
              Reviews
            </button>
          </div>
          <div className="py-4">
            <p className="text-gray-600">
              {product.description}
            </p>
            <p className="text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div key={relatedProduct.id} className="card group">
                <Link to={`/products/${relatedProduct.id}`}>
                  <img 
                    src={relatedProduct.image.replace('.jpg', '.svg')} 
                    alt={relatedProduct.name} 
                    className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary mb-2">{relatedProduct.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-primary font-bold">${relatedProduct.price.toFixed(2)}</span>
                      <button 
                        className="btn btn-primary py-1 px-3 text-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addToCart(relatedProduct.id);
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;