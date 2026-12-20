import { products } from "@/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProductDetailsProps = {
    params: Promise<{id: string}>;
};

export default async function ProductDetailsPage({params}: ProductDetailsProps){
    const { id } = await params;

    const product = products.find(
        (item) => item.id === Number(id)
    );
    if(!product){
        notFound();
    }

    return(
        <>
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Product Details</h1>
            <div className="border p-6 rounded-lg shadow-md">
                <p>ID: {product.id}</p>
                <p>Name: {product.name}</p>
                <p>Description: {product.description ?? "No description"}</p>
                <p>Price: ৳{product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>Category: {product.category}</p>
                <p>Active: {product.isActive ? "Yes" : "No"}</p>
                <p>Created At: {product.createdAt.toLocaleDateString()}</p>
                <p>Updated At: {product.updatedAt.toLocaleDateString()}</p>
                <Link href={"/products"}>Back to Products</Link>

            </div>

        </main>
        </>
    )

}
