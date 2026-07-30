const fs = require("fs").promises;
const path = require("path");

// 1. Update imports to match your v3 config
const { s3Client, S3_Bucket } = require("../config/aws-config");
const {
  ListObjectsV2Command,
  GetObjectCommand,
} = require("@aws-sdk/client-s3");

async function pullRepo() {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    // 2. Use the v3 Command syntax
    const listCommand = new ListObjectsV2Command({
      Bucket: S3_Bucket, // Match the exact variable name from config
      Prefix: "commits/",
    });

    // 3. Send the command via the client
    const data = await s3Client.send(listCommand);

    // Guard clause in case the bucket is empty
    if (!data.Contents) {
      console.log("No commits found in S3.");
      return;
    }

    const objects = data.Contents;

    for (const object of objects) {
      const key = object.Key;
      const commitDir = path.join(
        commitsPath,
        path.dirname(key).split("/").pop()
      );

      await fs.mkdir(commitDir, { recursive: true });

      // 4. Fetch the file using the v3 Command syntax
      const getCommand = new GetObjectCommand({
        Bucket: S3_Bucket,
        Key: key,
      });

      const fileContent = await s3Client.send(getCommand);

      // 5. In v3, the response Body is a stream. We must convert it to a byte array before saving.
      const byteArray = await fileContent.Body.transformToByteArray();

      await fs.writeFile(path.join(repoPath, key), byteArray);
    }

    // Moved this outside the loop so it only logs once at the end
    console.log("All commits pulled from S3.");
  } catch (err) {
    console.error("Unable to pull : ", err);
  }
}

module.exports = { pullRepo };
