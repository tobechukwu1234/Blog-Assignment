import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title:{
    type: String,
    required: [true, "Title is required"],
    unique: true
  }, 
  content:{
    type: String,
    required: [true, "Content is required"],
  },
  author:{
    type: String,
    required: [true, "Author is required"],
  },
  writtenAt:{
    type: String,
  }
}, {timestamps: true});


const BlogModel = mongoose.model("Blog", blogSchema);
export default BlogModel;