import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-5xl font-bold text-red-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold mt-4">
                Product Not Found
            </h2>

            <p className="mt-3">
                Sorry, the requested product does not exist.
            </p>

            <Link
                href="/products"
                className="mt-6 text-blue-600 underline"
            >
                Back to products
            </Link>
        </div>
    );
}