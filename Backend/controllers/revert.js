const fs = require("fs").promises;
const path = require("path");

async function revertRepo(commitID) {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    const commitDir = path.join(commitsPath, commitID);
    const parentDir = path.resolve(repoPath, ".."); // Resolves to your project root

    // 1. Read all files and folders inside the specific commit directory
    const items = await fs.readdir(commitDir);

    for (const item of items) {
      const sourcePath = path.join(commitDir, item);
      const destPath = path.join(parentDir, item);

      // 2. Use fs.cp with { recursive: true } instead of copyFile
      // This allows it to safely copy nested folders as well as flat files
      await fs.cp(sourcePath, destPath, { recursive: true });
    }

    console.log(`Commit ${commitID} reverted successfully!`);
  } catch (err) {
    console.error("Unable to revert : ", err);
  }
}

module.exports = { revertRepo };
