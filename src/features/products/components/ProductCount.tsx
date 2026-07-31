interface Props {
  count: number;
}

const ProductCount = ({ count }: Props) => {
  return (
    <p className="mb-8 text-sm text-gray-500">
      Showing {count} Products
    </p>
  );
};

export default ProductCount;