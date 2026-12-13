
const { errorResponse } = require('../configs/app.response');

// 404 - not found error handler
// eslint-disable-next-line no-unused-vars
exports.notFoundRoute = (_req, res, _next) => {
  res.status(404).json(errorResponse(
    4,
    'БЕЛГІСІЗ СҰРАНЫС',
    'Сұратылған мекенжай табылмады.'
  ));
};

// 500 - internal server error handler
exports.errorHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return next('Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
  }
  if (err.message) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      err.message
    ));
  } else {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      'Қате пайда болды. Қайталап көріңіз.'
    ));
  }
};
