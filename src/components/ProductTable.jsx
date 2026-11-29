
function ProductTable({ products, onEdit, onDelete }) {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Tên sản phẩm</th>
            <th>Số lượng tồn kho</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>

              <td>
                {p.stock > 0 ? (
                  <span className="stock-available">Còn hàng</span>
                ) : (
                  <span className="stock-unavailable">Hết hàng</span>
                )}
              </td>

              <td>
                <button onClick={() => onEdit(p)}>Sửa</button>
                <button onClick={() => onDelete(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ProductTable;
