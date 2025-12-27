import { useContext } from "react"
import { useParams } from "react-router-dom"
import { ShopContext } from "../Context/ShopContext"
import Breadcrum from "../Components/Breadcrums/Breadcrum"
import ProductDisplay from "../Components/ProductDisplay/ProductDisplay"
import DescriptionBox from "../Components/DescriptionBox/DescriptionBox"
import RelatedProducts from "../Components/RelatedProducts/RelatedProducts"

const Product = () => {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()

  const product = all_product.find(
    (item) => item.id === Number(productId)
  )

  if (!product) {
    return <h2>Loading...</h2>
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox />

      <RelatedProducts
        category={product.category}
        currentId={product.id}
      />
    </div>
  )
}

export default Product
