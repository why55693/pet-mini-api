// 数据分页辅助函数
const paginate = (items, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const data = items.slice(offset, offset + limit);
  return {
    data,
    page: parseInt(page),
    limit: parseInt(limit),
    total: items.length,
    totalPages: Math.ceil(items.length / limit)
  };
};

// 生成分页查询参数
const getPaginationParams = (req) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit) || 10));
  return { page, limit };
};

module.exports = {
  paginate,
  getPaginationParams
};
