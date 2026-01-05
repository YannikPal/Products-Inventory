
const Product = (props) =>
{


    
    const {id,name,price,in_stock } = props.products;
   
    return (
        <div className="card">
            <div className="product-control">
                <span className="product-id">{id}</span>
                <p className="product-name">{name }</p>
            </div>
            <div className="product-details">
                <p className="product-price">{ price}</p>
                <p className={`product-stock ${in_stock?'available':'unavailable'}`}>{ in_stock?"In Stock":"Unavailable"}</p>
            </div>
          </div>
      )
}

export default Product;