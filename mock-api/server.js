// Fake API riêng cho bài luyện tập HomeGear Admin.
import http from 'node:http';
import { categories, initialProducts } from './data.js';

const PORT = Number(process.env.API_PORT || 3001);
let products = initialProducts.map((product) => ({ ...product }));

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(data === null ? '' : JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve(null);
      }
    });
  });
}

function validateProduct(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (name.length < 3) return { message: 'Tên sản phẩm phải có ít nhất 3 ký tự', field: 'name' };
  if (typeof body.sku !== 'string' || !/^[A-Z]{3}-\d{4}$/.test(body.sku)) {
    return { message: 'Mã SKU phải có dạng ABC-1234', field: 'sku' };
  }
  if (!categories.some((category) => category.id === body.category)) {
    return { message: 'Danh mục không hợp lệ', field: 'category' };
  }
  const price = Number(body.price);
  if (body.price === '' || !Number.isFinite(price) || price <= 0) {
    return { message: 'Giá phải lớn hơn 0', field: 'price' };
  }
  const stock = Number(body.stock);
  if (body.stock === '' || !Number.isInteger(stock) || stock < 0) {
    return { message: 'Số lượng tồn kho phải là số nguyên không âm', field: 'stock' };
  }
  if (!['active', 'inactive'].includes(body.status)) {
    return { message: 'Trạng thái không hợp lệ', field: 'status' };
  }
  return null;
}

function handleRequest(method, url, body) {
  const path = url.pathname;

  if (method === 'GET' && path === '/api/categories') {
    return [200, categories];
  }

  if (method === 'GET' && path === '/api/products') {
    return [200, products];
  }

  if (path === '/api/products' && method === 'POST') {
    if (body === null) return [400, { message: 'Dữ liệu gửi lên không phải JSON hợp lệ' }];
    const error = validateProduct(body);
    if (error) return [400, error];
    if (products.some((product) => product.sku === body.sku)) {
      return [409, { message: 'Mã SKU đã tồn tại', field: 'sku' }];
    }

    const newProduct = {
      id: Math.max(0, ...products.map((product) => product.id)) + 1,
      name: body.name.trim(),
      sku: body.sku,
      category: body.category,
      price: Number(body.price),
      stock: Number(body.stock),
      status: body.status,
      createdAt: new Date().toISOString(),
    };
    products.push(newProduct);
    return [201, newProduct];
  }

  const match = path.match(/^\/api\/products\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) return [404, { message: 'Không tìm thấy sản phẩm' }];

    if (method === 'GET') return [200, products[index]];

    if (method === 'PUT') {
      if (body === null) return [400, { message: 'Dữ liệu gửi lên không phải JSON hợp lệ' }];
      const error = validateProduct(body);
      if (error) return [400, error];
      if (products.some((product) => product.sku === body.sku && product.id !== id)) {
        return [409, { message: 'Mã SKU đã tồn tại', field: 'sku' }];
      }

      products[index] = {
        ...products[index],
        name: body.name.trim(),
        sku: body.sku,
        category: body.category,
        price: Number(body.price),
        stock: Number(body.stock),
        status: body.status,
      };
      return [200, products[index]];
    }

    if (method === 'DELETE') {
      products.splice(index, 1);
      return [204, null];
    }
  }

  return [404, { message: 'Không tìm thấy đường dẫn API' }];
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const body = ['POST', 'PUT'].includes(req.method) ? await readBody(req) : {};

  const [status, data] = handleRequest(req.method, url, body);
  sendJson(res, status, data);
});

server.listen(PORT, () => {
  console.log(`HomeGear Fake API đang chạy tại http://localhost:${PORT}`);
});
