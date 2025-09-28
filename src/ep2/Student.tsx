import { useParams } from "react-router";

export default function Student() {
  const { name } = useParams();

  return (
    <div>
      <h1>Student Detail</h1>
      <p>Tên sinh viên là: {name}</p>
    </div>
  );
}
