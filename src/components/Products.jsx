import { useState,useEffect} from "react";
import Product from "./Product";

const Products = () =>
{
    const [data, setData] = useState([]);
    const [url,setUrl]=useState("http://localhost:3001/products")

    useEffect(() => {
        
        const fetchProducts = async() =>
        {
            try { 
                const req = await fetch(url);
            const resp = await req.json();
            setData(resp);
            }
            catch (err)
            {
                console.error(err)
            }
        } 

        fetchProducts();
         
    }, [url]);

    return (
        <>
            <div className="filter-controls">
                        <button type="button" className="btn btn-all" onClick={()=>setUrl("http://localhost:3001/products")}>All</button>
                        <button type="button" className="btn btn-inStock" onClick={()=>setUrl("http://localhost:3001/products?in_stock=true")}>InStock</button>
                <button type="button" className="btn btn-unavailable" onClick={()=>setUrl("http://localhost:3001/products?in_stock=false")}>Unavailable</button>
                <span className="products-total">Total: {data.length }</span>
            </div>
         <div className="products">
            
            {
                data.map((item) => {
                    
                    return <Product key={item.id} products={item} />
                })
            }
        </div>
        </>
    )
}

export default Products;