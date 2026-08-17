// this file is use to create Server

const express = require("express")
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const noteModel = require('./models/note.model')
const cors = require('cors')


const app = express()

app.use(cors())
app.use(express.json())


const upload = multer({storage: multer.memoryStorage()})

app.post('/create-post',upload.single("image"), async (req, res) => {
    console.log(req.body)
    console.log(req.file)
    const result = await uploadFile(req.file.buffer)

    const post = await noteModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post Created Successfully",
        post
    })
})

app.get('/posts', async (req, res) => {

    const posts = await noteModel.find()

    return res.status(200).json({
        message: "Posts Fetched Successfully",
        posts
    })
})

// app.post('/notes', async (req, res) => {
//     const data = req.body
//     await noteModel.create({
//         title: data.title,
//         description: data.description
//     })

//     res.status(201).json({
//         message: "Note Created"
//     })
// })

// app.get('/notes', async (req, res) => {

//     const notes = await noteModel.find()

//     res.status(200).json({
//         message: "Notes Fetched Successfully",
//         notes: notes
//     })
// })

// // the DataBase user password : 2KQcApW2slWoY2DH
// // mongodb+srv://Ha-complete-backend:2KQcApW2slWoY2DH@ha-complete-backend.mtxmgqu.mongodb.net/

// app.delete('/notes/:id', async (req, res) => {
//     const id = req.params.id
//     await noteModel.findOneAndDelete({
//         _id: id
//     })
//     res.status(200).json({
//         message: "Note Deleted Successfully"
//     })

// })

// app.patch('/notes/:id', async (req, res) => {
//     const id = req.params.id
//     const description = req.body.description

//     await noteModel.findOneAndUpdate(
//         {
//             _id: id
//         },
//         {
//             description: description
//         }
//     )

//     res.status(200).json({
//         message: "Note Updated Uuccessfully"
//     })
// })

module.exports = app 