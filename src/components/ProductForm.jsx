
import { useState } from "react";

function ProductForm({ initialData, onSubmit, onCancel }) {
  // Khởi tạo dữ liệu form
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    sku: initialData?.sku || "",
    category: initialData?.category || "kitchen",
    price: initialData?.price || "",
    stock: initialData?.stock ?? 0,
    status: initialData?.status || "active",
  });

  // Xử lý khi người dùng nhập dữ liệu
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Xử lý khi submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{initialData ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>

      <div>
        <label>Tên sản phẩm</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Mã sản phẩm (SKU)</label>
        <input
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Danh mục</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="kitchen">Nhà bếp</option>
          <option value="cleaning">Vệ sinh</option>
          <option value="lighting">Chiếu sáng</option>
          <option value="furniture">Nội thất</option>
          <option value="decor">Trang trí</option>
        </select>
      </div>

      <div>
        <label>Giá sản phẩm</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div>
        <label>Số lượng tồn kho</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          min="0"
          required
        />
      </div>

      <div>
        <label>Trạng thái kinh doanh</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Đang kinh doanh</option>
          <option value="inactive">Ngừng kinh doanh</option>
        </select>
      </div>

      <button type="submit">Lưu</button>
      <button type="button" onClick={onCancel}>Hủy</button>
    </form>
  );
}

export default ProductForm;
