import BlogModel from "../models/blog.model.js";

export const getAllBlog = async (req, res) => {
  try {
    const blogs = await BlogModel.find(); //fetch all blogs from the database

    //check if blogs are found
    if(blogs.length <= 0){
      return res.status(404).json({
        status: "failed",
        message: "No blogs found"
      });
    }
    res.status(200).json({
      status: "success",
      data: blogs
    });
  } catch (error) {
    console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const createBlog = async (req, res) => {
  try {
    const {title} = req.body; //destructure title from the request body

    //check if a blog with the same title already exists
    const existingBlog = await BlogModel.findOne({title});
    if(existingBlog){
      return res.status(400).json({
        status: "failed",
        message: "Blog with this title already exists"
      });
    }
    //create a new blog in the database
    const newBlog = await BlogModel.create(req.body);
    res.status(201).json({
      status: "success",
      data: newBlog
    });
  } catch (error) {
     console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const updateBlog = async (req, res) => {
  try {
    const {id} = req.params; //destructure id from the request parameters
    const currentBlog = await BlogModel.findById(id); //fetch the blog with the given id from the database

    if(!currentBlog){
      return res.status(404).json({
        status: "failed",
        message: "Blog not found"
      });
    }

    //update the blog with the new data from the request body and return the updated blog
    const updatedBlog = await BlogModel.findByIdAndUpdate(id, req.body, {new: true});
    res.status(200).json({
      status: "success",
      data: updatedBlog
    });
  } catch (error) {
     console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const deleteBlog = async (req, res) => {
  try {
    const {id} = req.params; //destructure id from the request parameters
    const currentBlog = await BlogModel.findById(id); //fetch the blog with the given id from the database
    if(!currentBlog){
      return res.status(404).json({
        status: "failed",
        message: "Blog not found"
      });
    }
    await BlogModel.findByIdAndDelete(id);
    res.status(200).json({
      status: "success",
      message: "Blog deleted successfully"
    });
  } catch (error) {
     console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}