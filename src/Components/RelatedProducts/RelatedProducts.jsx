import './RelatedProducts.css'
import all_product from '../Assets/all_product'
import Item from '../Item/Item'

const RelatedProducts = ({ category, currentId }) => {

  console.log("Related category:", category)

  const relatedProducts = all_product.filter(
    (item) =>
      item.category === category && item.id !== currentId
  )

  return (
    <div className='relatedproducts'>
      <h1>Related Products</h1>
      <hr />

      <div className="relatedproducts-item">
        {relatedProducts.length > 0 ? (
          relatedProducts.slice(0, 4).map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>No related products</p>
        )}
      </div>
    </div>
  )
}

export default RelatedProducts
