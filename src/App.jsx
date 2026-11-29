import { useEffect, useState } from "react";
import axiosClient from "./api/axiosClient";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";

export default function App() {
  // Lưu danh sách sản phẩm
  const [product, setProduct] = useState([]);

  // Lưu sản phẩm đang được sửa
  const [editingProduct, setEditingProduct] = useState(null);

// Điều khiển việc hiển thị form
  const [showForm, setShowForm] = useState(false);

  
  // Lấy danh sách từ API
  const getProduct = async () => {
    try {
      const response = await axiosClient.get("/products");

      setProduct(response.data);
    } catch (error) {
      console.error("Lỗi:", error);
    }
  };

  // Tự động gọi API
  useEffect(() => {
    getProduct();
  }, []);
  // Mở form thêm sản phẩm
  const handleAdd = () => {
    setEditingProduct(null);
    setShowForm(true);
  };
  

  // Xử lý khi nhấn nút Sửa
  // Mở form sửa sản phẩm
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Xử lý khi nhấn nút Xóa
  // Xử lý xóa sản phẩm
const handleDelete = async (id) => {
  try {
    await axiosClient.delete(`/products/${id}`);

    // Tải lại danh sách sau khi xóa
    getProduct();
  } catch (error) {
    console.error("Lỗi xóa sản phẩm:", error);
  }
};

  // Xử lý thêm hoặc sửa sản phẩm
  const handleSubmit = async (data) => {
    try {
      if (editingProduct) {
        // Nếu có sản phẩm đang sửa -> gọi PUT
        await axiosClient.put(`/products/${editingProduct.id}`, data);
      } else {
        // Nếu không có -> gọi POST
        await axiosClient.post("/products", data);
      }

      // Tải lại danh sách sản phẩm
      getProduct();

      // Đóng form
      setShowForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error("Lỗi lưu sản phẩm:", error);
    }
  };

  return (
    <div className="container">
      <h1>Quản lý sản phẩm</h1>
      <button onClick={handleAdd}> + Thêm sản phẩm</button>
      {showForm && (
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
      <ProductTable
        products={product}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
