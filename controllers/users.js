export default {
  async profile(req, res, next) {
    try {
      res.json({
        params: req.params,
        query: req.query,
      });
    } catch (e) {
      next(e);
    }
  },

  async login(req, res, next) {
    try {
      res.json({
        params: req.params,
        query: req.query,
      });
    } catch (e) {
      next(e);
    }
  },
}