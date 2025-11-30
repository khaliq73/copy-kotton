import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import ProductGallery from '../components/ui/ProductGallery';
import SizeChart from '../components/ui/SizeChart';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  
  // Get related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="pt-[113px] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link to="/products">
            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
              Back to Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Product specifications (can be added to product data later)
  const productSpecs = {
    fit: product.fit || 'Oversized',
    fabric: product.fabric || 'Cotton Fleece',
    print: product.print || 'DTF - Direct To Film',
    unisex: product.unisex !== undefined ? product.unisex : true,
    modelHeight: product.modelHeight || "6'3",
    modelSize: product.modelSize || 'L',
  };

  return (
    <div className="pt-[113px] min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-12">
        {/* Back Button */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-6 md:mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16">
          {/* Product Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-[133px] self-start"
          >
            <ProductGallery images={product.images} productName={product.name} />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
                {product.name}
              </h1>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-base">
                  {product.description}
                </p>
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="pt-4">
              <WhatsAppButton productName={product.name} size="lg" />
            </div>
          </motion.div>
        </div>

        {/* Size Chart Section */}
        <div className="mb-16 border-t border-gray-200 pt-12">
          <SizeChart />
        </div>

        {/* Product Information Section */}
        <div className="mb-16 border-t border-gray-200 pt-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">Product Information</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Specifications */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-900">Product Specifications</h3>
              <dl className="space-y-3">
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">Fit:</dt>
                  <dd className="text-gray-600">{productSpecs.fit}</dd>
                </div>
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">Fabric:</dt>
                  <dd className="text-gray-600">{productSpecs.fabric}</dd>
                </div>
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">Print:</dt>
                  <dd className="text-gray-600">{productSpecs.print}</dd>
                </div>
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">Uni-sex:</dt>
                  <dd className="text-gray-600">{productSpecs.unisex ? 'Yes' : 'No'}</dd>
                </div>
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">(M) Model Height:</dt>
                  <dd className="text-gray-600">{productSpecs.modelHeight}</dd>
                </div>
                <div className="flex">
                  <dt className="font-medium text-gray-700 w-32">(M) Model wearing size:</dt>
                  <dd className="text-gray-600">{productSpecs.modelSize}</dd>
                </div>
              </dl>
            </div>

            {/* Product Care */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-900">Product Care</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Avoid bleach.</li>
                <li>• Do not iron directly over print.</li>
                <li>• Dry cleaning is not recommended.</li>
                <li>• Do not tumble dry.</li>
              </ul>
            </div>
          </div>

          {/* Please Note */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">Please Note</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Colors may slightly vary depending on your screen brightness.</li>
              <li>• Actual product specifications may vary +/-5%</li>
            </ul>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
