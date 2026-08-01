const mongoose = require("mongoose");
const Repository = require("../model/repoModel");
const User = require("../model/userModel");
const Issue = require("../model/issueModel");

async function createRepository(req, res) {
  const { owner, name, issues, content, description, visibility } = req.body;
  try {
    if (!name) {
      return res.status(400).json({ error: " Repository name is required!" });
    }
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ error: " User Id is required!" });
    }

    const newRepository = new Repository({
      name,
      description,
      visibility,
      owner,
      content,
      issues,
    });

    const result = await newRepository.save();

    res.status(201).json({
      message: "Repository created!",
      repositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during updating : ", err.message);
    res.status(500).send("Server error!");
  }
}

async function getAllRepositories(req, res) {
  res.send("All Repositories fetched");
}

async function fetchRepositoryById(req, res) {
  res.send("Repository Details fetched");
}

async function fetchRepositoryByName(req, res) {
  res.send("Repository Details fetched");
}

async function fetchRepositoryForCurrentUser(req, res) {
  res.send("Repository for logged in user fetched");
}

async function updateRepositoryById(req, res) {
  res.send("Repository Updated!!");
}

async function toggleVisibilityById(req, res) {
  res.send("Visibility Toggled!!");
}

async function deleteRepositoryById(req, res) {
  res.send("Repository Deleted!!");
}

module.exports = {
  createRepository,
  getAllRepositories,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoryForCurrentUser,
  updateRepositoryById,
  toggleVisibilityById,
  deleteRepositoryById,
};
