const fs = require("fs").promises;
const path = require("path");
const { s3Client, S3_Bucket } = require("../config/aws-config");
const { PutObjectCommand } = require("@aws-sdk/client-s3");

async function pushRepo() {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    const commitDirs = await fs.readdir(commitsPath);
    for (const commitDir of commitDirs) {
      const commitPath = path.join(commitsPath, commitDir);
      const files = await fs.readdir(commitPath);

      for (const file of files) {
        const filePath = path.join(commitPath, file);
        const fileContent = await fs.readFile(filePath);
        const params = {
          Bucket: S3_Bucket, // 2. Updated casing to match the import
          Key: `commits/${commitDir}/${file}`,
          Body: fileContent,
        };

        // 3. Replaced s3.upload().promise() with the v3 syntax
        const command = new PutObjectCommand(params);
        await s3Client.send(command);
      }
    }

    console.log("All commits pushed to S3.");
  } catch (err) {
    console.error("Error pushing to S3 : ", err);
  }
}

module.exports = { pushRepo };
