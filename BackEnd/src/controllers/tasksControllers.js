
import Task  from "../models/Task.js";

export const getAllTasks = async (req, res) => {  
try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // sort từ dưới lên
    res.status(200).json(tasks);
} catch (error) 
{
  console.error("Error fetching tasks:", error);
    res.status(500).json({ message: "Server Error" });  
}

};
 
 export const createTask = async (req, res) => {
    try {
        const { title,status} = req.body; // khai báo các trường này để nó lưu lên db 
        const task = new Task({ title,status });
        const newTask= await task.save();
        res.status(201).json(newTask);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ message: "Server Error" });
    }
 }
 export const updateTask = async (req, res) => {
   try {
    const { id,title, status,completeAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
       req.params.id,
      { 
        title,
        status, 
        completeAt 
      },  
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(updatedTask);
    
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: "Server Error" });
  }
}


export const deleteTask = async (req, res) => {

  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully", task: deletedTask });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: "Server Error" });
  }
}