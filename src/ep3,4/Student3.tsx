import { useState } from "react";
import { useSearchParams } from "react-router";

export default function Student() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState("");

  // Lấy giá trị từ URL
  const studentName = searchParams.get("studentName") || "";

  // Xử lý khi bấm nút tìm kiếm
  const handleSearch = () => {
    if (inputValue.trim()) {
      setSearchParams({ studentName: inputValue });
    }
  };

  return (
    <div>
      <h2>Student Search</h2>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>

      {/* Hiển thị kết quả nếu có */}
      {studentName && <p>Kết quả tìm kiếm cho: {studentName}</p>}
    </div>
  );
}
