
function Body() {
    const products = [
        {
            id: 1,
            name: "jeans",
            price: 3000,
            brand: "Levis",
            img: "images/levis jeans.jpg"
        },
        {
            id: 2,
            name: "t-shirt",
            price: 1500,
            brand: "Nike",
            img: "images/nike t-shirts.jpg"
        },
        {
            id: 3,
            name: "shoes",
            price: 5000,
            brand: "Adidas",
            img: "images/adidas shoes.jpg"
        },
    ];

    // 1. Create the function
    function handleClick(product) {
        alert(`Added ${product.name} to your cart!`);
    }

    return (
        <div className="product-grid">

            {products.map((product) => (
                <div className="product-card" key={product.id}>

                    <div className="product-image">
                        <img src={product.img} alt={product.name} />
                    </div>

                    <div className="product-info">
                        <h2>{product.name}</h2>
                        <p>Ksh {product.price}</p>
                        <p>{product.brand}</p> 

                        {/* 2. Connect the function */}
                        <button
                            className="cart"
                            onClick={() => handleClick(product)}
                        >
                            Add to Cart
                        </button>
                    </div>

                </div>
            ))}

        </div>
    );
}

export default Body;
