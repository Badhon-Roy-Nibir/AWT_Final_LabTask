import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
import { Product } from '@/types/product';

export default function ProductsPage(){
    return(
        <>
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-6">Product Inventory</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    products.map((product) => (
                        <ProductCard key={product.id} product={product}>

                        </ProductCard>
                    ))
                }

            </div>


        </main>
        </>
    )
}