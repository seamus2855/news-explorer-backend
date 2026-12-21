const {
  PORT = 3001,
  MONGODB_URI = 'mongodb://127.0.0.1:27017/newsexplorer',
  JWT_SECRET = 'some-secret-key',
} = process.env;

module.exports = {
  PORT,
  MONGODB_URI,
  JWT_SECRET,
};
