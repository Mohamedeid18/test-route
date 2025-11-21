import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";

const ProductCard = ({product:{image,title,price,description}}) => {
  return (
      <Card className="w-[480px] mx-auto md:w-96 lg:w-80 shadow-xl hover:shadow-2xl transition-shadow duration-300 my-10 max-h-[550px]">
      <CardHeader shadow={false} floated={false} className="h-72">
        <img
          src={image}
          alt={title}
          className="h-72 w-full md:w-72 md:mx-auto object-contain"
        />
      </CardHeader>
      <CardBody>
        <div className="mb-2 flex-col text-center gap-3 flex">
          <Typography color="blue-gray" className="text-lg font-bold" title={title}>
            {title.substring(0, 12)}...
          </Typography>
          <Typography color="blue-gray" className="font-bold">
            {price} $
          </Typography>
        </div>
        <Typography
          variant="small"
          color="gray"
          className="font-normal opacity-75" title={description}
        >
          {description.substring(0, 120)}...
        </Typography>
      </CardBody>
      <CardFooter className="pt-0">
        <Button
          ripple={false}
          fullWidth={true}
          className="bg-blue-gray-300 text-white shadow-none hover:scale-105 hover:shadow-none hover:bg-blue-gray-600 focus:scale-105 focus:shadow-none active:scale-100"
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ProductCard