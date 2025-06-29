const UserModel=require("../model/UserModel");
const TaskAssignModel=require("../model/TaskModel");

const Excel=require("exceljs");

const Home=async(req, res)=>{
    res.render("home");
}


const AddUser=async(req, res)=>{
    res.render("adduser");
}


const CreateTask=async(req, res)=>{
    const UserData=await UserModel.findAll();
    res.render("createtask",{UserData:UserData});
}


const Display=async(req, res)=>{ 
    const data=await TaskAssignModel.findAll();
    res.render("display", {mydata:data});
}

// const CreateUser=async(req, res)=>{
//     const {name, email, mobile}=req.body;
//     const newUser=await UserModel.create({ 
//         name:name,email:email,mobile:mobile});
// }

const CreateUser = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;

    if (!name || !email || !mobile) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const newUser = await UserModel.create({ name, email, mobile });
    
    // res.status(201).json({ success: true, message: "User created successfully", data: newUser });
    res.render("createtask")
} catch (error) {
    console.error("Error creating user:", error);
    // res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
};


const AddTask=async(req, res)=>{
    const {name,task,description,status}=req.body;
    const findUserDetails=await UserModel.findOne({
        where:{name:name} 
    })

    const TaskAssign=await TaskAssignModel.create({
            name:name,
            email:findUserDetails.email,
            task:task,
            description:description,
            status:status
    })

}   


const Download=async(req, res)=>{
var options = {
    filename: './streamed-workbook.xlsx',
    useStyles: true,
    useSharedStrings: true
};

const workbook = new Excel.Workbook();
  const worksheet = workbook.addWorksheet('TaskAssignModel');
worksheet.columns = [
    { header: 'Name', key: 'name', width: 10 },
    { header: 'Email', key: 'email', width: 32 }, 
    { header: 'Task', key: 'task', width: 10 },
    { header: 'Task Description', key: 'description', width: 20 },
    { header: 'Task Status', key: 'status', width: 10 }
];

const display=await TaskAssignModel.findAll();
display.forEach(Task => {worksheet.addRow(Task);});

const worksheet2 = workbook.addWorksheet('UserModel');
worksheet2.columns = [
    { header: 'Name', key: 'name', width: 10 },
    { header: 'Email', key: 'email', width: 32 }, 
    { header: 'Mobile No.', key: 'mobile', width: 15 }, 
    ];

const displayUser=await UserModel.findAll();
displayUser.forEach(User => {worksheet2.addRow(User);});

res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); res.setHeader("Content-Disposition", "attachment; filename=" + "task_user_data.xlsx");

// Write the workbook to the response object 
workbook.xlsx.write(res).then(() => res.end());
  


}

module.exports={
    Home,
    AddUser,
    CreateTask,
    Display,
    CreateUser,
    AddTask,
    Download
}