const mongoose = require("mongoose");
const validator = require("validator");

const articleSchema = new mongoose.Schema({
  keyword: {
    type: String,
    required: [true, 'The "keyword" field must be filled in'],
  },
  title: {
    type: String,
    required: [true, 'The "title" field must be filled in'],
  },
  text: {
    type: String,
    required: [true, 'The "text" field must be filled in'],
  },
  date: {
    type: String,
    required: [true, 'The "date" field must be filled in'],
  },
  source: {
    type: String,
    required: [true, 'The "source" field must be filled in'],
  },
  link: {
    type: String,
    required: [true, 'The "link" field must be filled in'],
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: "You must enter a valid URL for the article link",
    },
  },
  image: {
    type: String,
    required: [true, 'The "image" field must be filled in'],
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: "You must enter a valid URL for the article image",
    },
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
    select: false,
  },
});

module.exports = mongoose.model("article", articleSchema);
