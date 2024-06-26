const db = require("../models/index.js");
const { v4: uuidv4 } = require("uuid");
const _ = require("lodash");
const aws = require("aws-sdk");

// Model
const psdocmas = db.psdocmas;
const Op = db.Sequelize.Op;

// Constant

function generateS3URL(filename) {
  return new Promise(async (resolve, reject) => {
    aws.config.update({
      accessKeyId: process.env.AWS_S3_DIGITEC_KEY,
      secretAccessKey: process.env.AWS_S3_DIGITEC_SECRET,
      region: process.env.AWS_S3_REGION
    });

    const s3 = new aws.S3();

    let file = await psdocmas.findOne({
      where: {
        psdocfnm: filename
      }, raw: true
    });

    if (file) {
      const bucketName = process.env.awsDigitecBucket;
      let path = await path_mapping(file.psdoctyp);


      const objectKey = path + filename;
      const params = {
        Bucket: bucketName,
        Key: objectKey
      }

      // Check if the object exists
      s3.headObject(params, (err, metadata) => {
        if (err) {
          if (err.code === 'NotFound') {
            console.log("[AWS S3] Document Not Found")
            return reject("DOCUMENTNOTFOUND")
          }
          console.log("[AWS S3] Failed to identify the file");
          return reject("UNEXPECTEDERROR")
        }

        // If the object exists, generate a pre-signed URL
        s3.getSignedUrl('getObject', { ...params, Expires: 3600 }, (err, url) => {
          if (err) {
            console.log("[AWS S3] Failed to Sign a public URL");
            return reject("UNEXPECTEDERROR")
          }
          return resolve(url);
        });
      });
    } else return reject("DOCUMENTNOTFOUND");
  })
}

function uploadS3Object(docmas_object) {
  return new Promise(async (resolve, reject) => {
    aws.config.update({
      accessKeyId: process.env.AWS_S3_DIGITEC_KEY,
      secretAccessKey: process.env.AWS_S3_DIGITEC_SECRET,
      region: process.env.AWS_S3_REGION
    });

    const s3 = new aws.S3();

    // Path to the file you want to upload
    const basePath = await path_mapping(docmas_object.psdoctyp);
    const filePath = path.join(basePath, docmas_object.psdocfnm);

    // Read the file
    const fileStream = fs.createReadStream(filePath);

    // Capture the file stream error
    fileStream.on('error', function (err) {
      console.log('File Error', err);
      return reject(err);
    });

    // Upload parameters
    const uploadParams = {
      Bucket: process.env.awsDigitecBucket,
      Key: path.basename(filePath),
      Body: fileStream,
    };

    // Call S3 to upload the file
    s3.upload(uploadParams, function (err, data) {
      if (err) {
        console.log('Upload Error', err);
        return reject(err);
      }
      if (data) {
        console.log('Upload Success', data.Location);
        return resolve(true);
      }
    });
  })
}

function getFileObject(filename) {
  return new Promise(async (resolve, reject) => {
    let docmas = await psdocmas.findOne({
      where: {
        psdocfnm: filename
      }, raw: true
    });
    if (docmas) return resolve(docmas);
    else return reject("DOCUMENTNOTFOUND");
  });
}

function path_mapping(type) {
  return new Promise(async (resolve, reject) => {
    let path = "";
    switch (type) {
      case "2":
        path = constant.notificationAttachmentPath;
        break;
      case "3":
        path = constant.notificationImagePath;
        break;
      case "4":
        path = constant.emailAttachmentPath;
        break;
      case "5":
        path = constant.memberProfilePicturePath;
        break;
      case "6":
        path = constant.samplePath;
        break;
      case "7":
        path = constant.vehicleIconPath;
        break;
      case "8":
        path = constant.vehicleImagePath;
        break;
      case "9":
        path = constant.contentDocumentPath;
        break;
      default: break;
    }

    return resolve(path);
  })
}

module.exports = {
  generateS3URL,
  uploadS3Object,
  getFileObject
};
