const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");

dotenv.config();

const uri = process.env.MONGO_URL;

let client; //global variable h yeh because isko appn ne pure code me let kara h

async function connectClient() {
  if (!client) {
    // FIX 1: Removed the unsupported options object
    client = new MongoClient(uri);
    await client.connect();
  }
}
const getAllUsers = (req, res) => {
  res.send("All users fetched");
};

async function signup(req, res) {
  const { username, password, email } = req.body;
  try {
    await connectClient();
    const db = client.db("githubclone");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ username });
    if (user) {
      return res.status(400).json({ message: " User already exist!" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      username,
      password: hashedPassword,
      email,
      repositories: [],
      followedUsers: [],
      starRepos: [],
    };

    const result = await usersCollection.insertOne(newUser);

    const token = jwt.sign(
      { id: result.insertedId },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.json({ token });
  } catch (err) {
    console.error("Error during signup : ", err.message);
    res.status(500).send("Server error");
  }
}

const login = (req, res) => {
  res.send("LogginUp");
};

const getUsersProfile = (req, res) => {
  res.send("Profile fetched!");
};

const updateUserProfile = (req, res) => {
  res.send("Profile Updated");
};

const deleteUserProfile = (req, res) => {
  res.send("Profile deleted");
};

module.exports = {
  getAllUsers,
  signup,
  login,
  getUsersProfile,
  updateUserProfile,
  deleteUserProfile,
};
