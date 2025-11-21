import ProductCard from "../components/ProductCard.jsx";
const Products = ({products}) => {
  return (
    <>
       <div className=" mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:px-14 justify-between items-center gap-4">
         {products.map((prod) => (
           <ProductCard key={prod.id} product={prod} />
         ))}
        </div>
       </div>
    </>
  )
}

export default Products