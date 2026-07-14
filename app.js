const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://jyothika:Jyothika2002@ac-njzwpkd-shard-00-00.01mee5b.mongodb.net:27017,ac-njzwpkd-shard-00-01.01mee5b.mongodb.net:27017,ac-njzwpkd-shard-00-02.01mee5b.mongodb.net:27017/hackathonedb?ssl=true&replicaSet=atlas-qh0il0-shard-0&authSource=admin&appName=Cluster0").then(
    () => {
        console.log("mongo db connected")
    }
).catch(
    (error) => {
        console.log(error)
    }
)

const Team = mongoose.model("Teams", new mongoose.Schema(
    {
        teamId: String,
        teamName: String,
        teamLeaderName: String,
        leaderEmail: String,
        leaderPhone: String,
        collegeName: String,
        noofMembers: String,
        projectTitle: String,
        problemStatementTrack: String,
        technologyStack: String,
        mentorName: String,
        registrationDate: String,
        tableNo: String
    }
))


app.post("/view-team", async (req, res) => {
    const Teams = await Team.find()
    res.json(Teams)
})

app.post("/add-team", async (req, res) => {
    await Team.create(req.body)
    res.json({ "status": "successfull" })
})

app.listen(3000, () => {
    console.log("Server Started")
})