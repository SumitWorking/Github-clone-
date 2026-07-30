const createIssue = (req, res) => {
  res.send("Issue created");
};

const updateIssue = (req, res) => {
  res.send("Issue updated!");
};

const deleteIssueById = (req, res) => {
  res.send("Issue deleted");
};

const getAllIssues = (req, res) => {
  res.send("All issue fetched!");
};

const getIssueById = (req, res) => {
  res.send("Issue Detailed fetched");
};

module.exports = {
  createIssue,
  updateIssue,
  deleteIssueById,
  getAllIssues,
  getIssueById,
};
