import Todo from '../model/todo.model.js';

const createTodo = async (req, res) => {
    const { title } = req.body;
    try {
        if (!title) {
            return res.status(400).json({ message: "All fields are required!!!" });
        }
        const existTitle = await Todo.findOne({ title: title });
        if (existTitle) {
            return res.status(400).json({ message: "There is already a title exits in the same name" });
        }
        const newTodo = await Todo.create({
            title: title
        });
        res.status(201).json({ message: "Created Successfully!", created: newTodo });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", Error: error.message });
    }
}

const getAllTodo = async (req, res) => {
    try {
        const result = await Todo.find();
        if (!result || null || result.length == 0) {
            return res.status(400).json({ message: "No Todo list exits or found!" });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", Error: error.message });
    }
}

const getTodoById = async (req, res) => {
    const { id } = req.params
    // console.log("id", id);
    try {
        try {
            const result = await Todo.findOne({ _id: id });
            // console.log("result", result);
            if (!result) {
                return res.status(400).json({ message: "No posts found on this ID" });
            } else {
                return res.status(200).json(result);
            }
        } catch (error) {
            return res.status(400).json({ message: "No list item is found for this ID" });
        }
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
}

const updateTodoById = async (req, res) => {
    const { id } = req.params
    // console.log("id", id);
    const body = req.body
    // console.log("body", body)
    try {
        if (Object.entries(body).length === 0) {
            return res.status(400).json({ message: "All fields are required!" });
        }
        try {
            const result = await Todo.findByIdAndUpdate(id, body, { new: true, runValidators: true });
            // console.log("result", result);
            if (!result) {
                return res.status(400).json({ message: "No posts found on this ID" });
            } else {
                return res.status(200).json(result);
            }
        } catch (error) {
            return res.status(400).json({ message: "No posts found on this ID" });
        }
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
}

const deleteTodoById = async (req, res) => {
    const { id } = req.params
    // console.log("id", id);

    try {
        try {
            const result = await Todo.findByIdAndDelete(id);
            // console.log("result", result);
            if (!result) {
                return res.status(400).json({ message: "No posts found on this ID" });
            } else {
                return res.status(200).json({ message: "Post deleted Successfully", result });
            }
        } catch (error) {
            return res.status(400).json({ message: "No posts found on this ID" });
        }
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export { createTodo, getAllTodo, getTodoById, updateTodoById, deleteTodoById }