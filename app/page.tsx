"use client"
import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  function addToCart(product:any){
    setCart([...cart, product]);
    alert(product.title + " added to cart");
  }

  return (
    <div style={{padding:"30px"}}>

      <h1 style={{fontSize:"30px",fontWeight:"bold"}}>
        My E-Commerce Store
      </h1>

      <p>Cart Items: {cart.length}</p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(4,1fr)",
        gap:"20px",
        marginTop:"20px"
      }}>

        {products.map((p)=>(
          <div key={p.id} style={{border:"1px solid gray",padding:"10px"}}>

            <img src={p.image} style={{height:"120px"}}/>

            <h3>{p.title}</h3>

            <p>₹{Math.round(p.price * 83)}</p>

            <button
              onClick={()=>addToCart(p)}
              style={{
                background:"black",
                color:"white",
                padding:"5px",
                marginTop:"5px"
              }}
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}