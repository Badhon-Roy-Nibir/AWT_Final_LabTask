import styles from "./ProductCard.module.css"
import { Product } from "@/types/product"
import Link from "next/link"

type ProductCardProps = {
    product: Product;
}

export default function ProductCard({product}: ProductCardProps){
    return(
        <>
        <div className={styles.card}>
            <h2>{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Description: {product.description ?? "No descroption available!"}</p>
            <p>Status: {product.isActive ? "Active" : "Not Active"}</p>
            <Link href={`products/${product.id}`}>View details</Link>


        </div>
        </>
    )
}