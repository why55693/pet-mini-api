// 统一响应格式工具
class ResponseHandler {
  static success(res, data, message = '请求成功', statusCode = 200) {
    res.status(statusCode).json({
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    });
  }

  static error(res, message = '请求失败', statusCode = 400, errors = null) {
    res.status(statusCode).json({
      success: false,
      message,
      errors,
      timestamp: new Date().toISOString()
    });
  }

  static paginated(res, data, count, page = 1, limit = 10, message = '获取数据成功', statusCode = 200) {
    const totalPages = Math.ceil(count / limit);
    res.status(statusCode).json({
      success: true,
      message,
      data,
      pagination: {
        page,
        limit,
        total: count,
        totalPages,
        hasMore: page < totalPages
      },
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = ResponseHandler;
