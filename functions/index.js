const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getStorage } = require("firebase-admin/storage");

initializeApp();

exports.file = onRequest(async (req, res) => {
  const found = req.url.match(/\/data\/(.+)$/);
  if (!found)
    return res.status(400).send("missing file name");
  const name = found[1];

  const bucket = getStorage().bucket();
  const file = bucket.file(`data/${name}`);

  file.getMetadata()
    .then(([metadata]) => {
      res.setHeader("Content-Type", metadata.contentType || "application/octet-stream");
      res.setHeader("Content-Disposition", `attachment; filename="${name}"`);
      file.createReadStream().pipe(res);
    })
    .catch((error) => {
      res.status(404).send("invalid file name");
    });
});
