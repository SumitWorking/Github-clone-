const createRepository = (req, res) => {
  res.send("Repository created");
};

const getAllRepositories = (req, res) => {
  res.send("All Repositories fetched");
};

const fetchRepositoryById = (req, res) => {
  res.send("Repository Details fetched");
};

const fetchRepositoryByName = (req, res) => {
  res.send("Repository Details fetched");
};

const fetchRepositoryForCurrentUser = (req, res) => {
  res.send("Repository for logged in user fetched");
};

const updateRepositoryById = (req, res) => {
  res.send("Repository Updated!!");
};

const toggleVisibilityById = (req, res) => {
  res.send("Visibility Toggled!!");
};

const deleteRepositoryById = (req, res) => {
  res.send("Repository Deleted!!");
};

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
