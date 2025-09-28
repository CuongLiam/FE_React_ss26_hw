import { useParams } from "react-router";

export default function ProductDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>Product Detail</h1>
      <p>ID sản phẩm là: {id}</p>
    </div>
  );
}
