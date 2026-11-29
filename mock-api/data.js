// Dữ liệu mẫu HomeGear. Không cần chỉnh sửa trong các bước đầu.
export const categories = [
  { id: 'kitchen', name: 'Đồ dùng nhà bếp' },
  { id: 'cleaning', name: 'Thiết bị vệ sinh' },
  { id: 'lighting', name: 'Đèn và chiếu sáng' },
  { id: 'furniture', name: 'Nội thất' },
  { id: 'decor', name: 'Đồ trang trí' },
];

export const initialProducts = [
  { id: 1, name: 'Nồi chiên không dầu AirPro', sku: 'KIT-0001', category: 'kitchen', price: 1890000, stock: 24, status: 'active', createdAt: '2026-08-01T08:00:00.000Z' },
  { id: 2, name: 'Máy xay sinh tố BlendGo', sku: 'KIT-0002', category: 'kitchen', price: 790000, stock: 15, status: 'active', createdAt: '2026-08-02T08:00:00.000Z' },
  { id: 3, name: 'Máy hút bụi CleanMax', sku: 'CLN-0003', category: 'cleaning', price: 2490000, stock: 0, status: 'active', createdAt: '2026-08-03T08:00:00.000Z' },
  { id: 4, name: 'Đèn bàn LED Lumi', sku: 'LIG-0004', category: 'lighting', price: 350000, stock: 42, status: 'active', createdAt: '2026-08-04T08:00:00.000Z' },
  { id: 5, name: 'Ghế làm việc Ergo', sku: 'FUR-0005', category: 'furniture', price: 2150000, stock: 8, status: 'inactive', createdAt: '2026-08-05T08:00:00.000Z' },
  { id: 6, name: 'Kệ sách 5 tầng', sku: 'FUR-0006', category: 'furniture', price: 1250000, stock: 11, status: 'active', createdAt: '2026-08-06T08:00:00.000Z' },
  { id: 7, name: 'Đồng hồ treo tường Minimal', sku: 'DEC-0007', category: 'decor', price: 420000, stock: 0, status: 'inactive', createdAt: '2026-08-07T08:00:00.000Z' },
  { id: 8, name: 'Máy lọc không khí PureAir', sku: 'CLN-0008', category: 'cleaning', price: 3290000, stock: 6, status: 'active', createdAt: '2026-08-08T08:00:00.000Z' },
];

export default initialProducts;
