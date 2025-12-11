import { useState } from "react";
import { ProductFormUI } from "../ProductFormUI/ProductFormUI";

import { validateProduct } from "../../../utils/validateProducts";
import { uploadToImgbb } from "../../../services/uploadImage";
import { createProduct } from "../../../services/products";
import "../ProductFormContainer/ProductFormContainer.css";

export const ProductFormContainer = () => {

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",

    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        const newErrors = validateProduct({ ...product, file });
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try {
            // 1. Sube img a ImgBB y obtiene URL
            const imageUrl = await uploadToImgbb(file);


            const productData = {
              
                name: product.name,
                price: Number(product.price),
                category: product.category,
                description: product.description,
                image: imageUrl,
            };

            //  send datos (con el campo 'image') a MockAPI
            await createProduct(productData);
            alert("Producto cargado con exito");

            // Limpiamos edespués de carga
            setProduct({ name: "", price: "", category: "", description: "" });
            setFile(null);
        } catch (error) {
            setErrors({ general: error.message || "Error desconocido al procesar el producto" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProductFormUI
            product={product}
            errors={errors}
            onChange={handleChange}
            onFileChange={setFile}
            loading={loading}
            onSubmit={handleSubmit}
        />
    );
};