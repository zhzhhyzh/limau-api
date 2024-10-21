const db = require("../models/index.js");
const { v4: uuidv4 } = require("uuid");
const _ = require("lodash");
const aws = require("aws-sdk");
const path = require("path");
const fs = require("fs");
const createCsvWriter = require("csv-writer").createObjectCsvWriter;
// Model
const psdocmas = db.psdocmas;
const Op = db.Sequelize.Op;

// Constant
const constant = require("../constant/generalConfig.js");

function generateS3URL(filename, download) {
  return new Promise(async (resolve, reject) => {
    aws.config.update({
      accessKeyId: process.env.AWS_S3_DIGITEC_KEY,
      secretAccessKey: process.env.AWS_S3_DIGITEC_SECRET,
      region: process.env.AWS_REGION
    });

    const s3 = new aws.S3();

    let file = await psdocmas.findOne({
      where: {
        psdocfnm: filename
      }, raw: true
    });

    if (file) {
      const bucketName = process.env.AWS_S3_DIGITEC_BUCKET;
      let path = await path_mapping(file.psdoctyp);
      path = path.substring(2, path.length);

      const objectKey = path + filename;
      const params = {
        Bucket: bucketName,
        Key: objectKey
      }

      // Check if the object exists
      s3.headObject(params, async (err, metadata) => {
        if (err) {
          if (err.code === 'NotFound') {
            console.log("[AWS S3] Document Not Found")
            return reject("DOCUMENTNOTFOUND")
          }
          console.log("[AWS S3] Failed to identify the file");
          return reject("UNEXPECTEDERROR")
        }

        let file_type = file.psdocext;
        file_type = file_type.substring(1, file_type.length);
        file_type = await file_type_identify(file_type);

        let sign_params = {
          Bucket: bucketName,
          Key: objectKey,
          Expires: 3600
        }

        if (!download) {
          sign_params.ResponseContentType = file_type;
        } else {
          sign_params.ResponseContentDisposition = `attachment; filename="${file.psdoconm}"`;
          sign_params.ResponseContentType = file_type;
        }

        // If the object exists, generate a pre-signed URL
        let url = s3.getSignedUrl('getObject', sign_params);
        return resolve(url);
      });
    } else return reject("DOCUMENTNOTFOUND");
  })
}

function uploadS3Object(docmas_object, destination) {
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

    // Path to the folder you want to upload to
    destination = destination.substring(2, destination.length);

    // Read the file
    const fileStream = fs.createReadStream(filePath);

    // Capture the file stream error
    fileStream.on('error', function (err) {
      console.log('File Error', err);
      return reject(err);
    });

    // Upload parameters
    const uploadParams = {
      Bucket: process.env.AWS_S3_DIGITEC_BUCKET,
      Key: destination + docmas_object.psdocfnm,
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
        // Remove Temporary File
        fs.unlinkSync(filePath);
        return resolve(true);
      }
    });
  })
}

function deleteS3Object(filename) {
  return new Promise(async (resolve, reject) => {
    aws.config.update({
      accessKeyId: process.env.AWS_S3_DIGITEC_KEY,
      secretAccessKey: process.env.AWS_S3_DIGITEC_SECRET,
      region: process.env.AWS_REGION
    });

    const s3 = new aws.S3();

    let file = await psdocmas.findOne({
      where: {
        psdocfnm: filename
      }, raw: true
    });

    if (file) {
      const bucketName = process.env.AWS_S3_DIGITEC_BUCKET;
      let path = await path_mapping(file.psdoctyp);
      path = path.substring(2, path.length);

      const objectKey = path + filename;
      const params = {
        Bucket: bucketName,
        Key: objectKey
      }

      // Check if the object exists
      s3.headObject(params, async (err, metadata) => {
        if (err) {
          if (err.code === 'NotFound') {
            console.log("[AWS S3] Document Not Found")
            return reject("DOCUMENTNOTFOUND")
          }
          console.log("[AWS S3] Failed to identify the file");
          return reject("UNEXPECTEDERROR")
        }

        // Delete the object
        s3.deleteObject(params, async (err, data) => {
          if (err) {
            console.error('Error deleting object:', err);
            return reject("UNEXPECTEDERROR")
          } else {
            console.log('Successfully deleted object');

            await psdocmas.destroy({
              where: {
                id: file.id
              }
            });

            return resolve(true);
          }
        });
      });
    } else return reject("DOCUMENTNOTFOUND");
  })
}

function checkFileExistence(filename) {
  return new Promise(async (resolve, reject) => {
    aws.config.update({
      accessKeyId: process.env.AWS_S3_DIGITEC_KEY,
      secretAccessKey: process.env.AWS_S3_DIGITEC_SECRET,
      region: process.env.AWS_REGION
    });

    const s3 = new aws.S3();

    let file = await psdocmas.findOne({
      where: {
        psdocfnm: filename
      }, raw: true
    });

    if (file) {
      const bucketName = process.env.AWS_S3_DIGITEC_BUCKET;
      let path = await path_mapping(file.psdoctyp);

      const objectKey = path + filename;
      const params = {
        Bucket: bucketName,
        Key: objectKey
      }

      // Check if the object exists
      s3.headObject(params, async (err, metadata) => {
        if (err) {
          if (err.code === 'NotFound') {
            console.log("[AWS S3] Document Not Found")
            return reject("DOCUMENTNOTFOUND")
          }
          console.log("[AWS S3] Failed to identify the file");
          return reject("UNEXPECTEDERROR")
        }

        return resolve(true);
      });
    } else return reject("DOCUMENTNOTFOUND");
  })
}

function write_to_csv_standard(header, body, path, filename, type, reference) {
  return new Promise(async (resolve, reject) => {
    const csvWriter = createCsvWriter({
      path: path,
      header: header,
      alwaysQuote: true,
    });
    if (!reference || _.isEmpty(reference)) reference = uuidv4() + ".csv";

    csvWriter.writeRecords(body).then(async () => {
      // Create Docmas
      let created = await psdocmas.create({
        psdocfnm: reference,
        psdoconm: filename,
        psdoctyp: type,
        psdocext: ".csv"
      });
      created = created.get({ plain: true });

      // Check Path
      let destination_path = await path_mapping(type);
      // Move the File to S3
      await uploadS3Object(created, destination_path);

      return resolve(reference);
    }).catch(err => {
      return reject(err);
    })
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

function checkFileExistLocal(docmas) {
  return new Promise(async (resolve, reject) => {
    const basePath = await path_mapping(docmas.psdoctyp);
    const filePath = path.join(basePath, docmas.psdocfnm)

    let exists = fs.existsSync(filePath);
    if (!exists) return resolve(false);
    else return resolve(filePath);
  })
}

function path_mapping(type) {
  return new Promise(async (resolve, reject) => {
    let path = "";
    switch (type) {
      case "1":
        path = constant.documentTempPath;
        break;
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
      case "10":
        path = constant.reportPath;
        break;
      default: break;
    }

    return resolve(path);
  })
}

function file_type_identify(type) {
  return new Promise((resolve, reject) => {
    let file_type = "";

    switch (type) {
      case "jpg":
      case "jpeg":
        file_type = 'image/jpeg';
        break;
      case "png":
        file_type = 'image/png';
        break;
      case "pdf":
        file_type = 'application/pdf'
        break;
      case "csv":
        file_type = 'text/csv';
        break;
      case "xls":
        file_type = 'application/vnd.ms-excel';
        break;
      case "xlsx":
        file_type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        break;
      case "ppt":
        file_type = 'application/vnd.ms-powerpoint';
        break;
      case "pptx":
        file_type = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
        break;
      case "txt":
        file_type = 'text/plain';
        break;
      case "doc":
        res.set('Content-Type', 'application/msword');
        break;
      case "docx":
        file_type = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        break;
      default:
        break;
    }
    return resolve(file_type);
  })
}

module.exports = {
  generateS3URL,
  uploadS3Object,
  getFileObject,
  deleteS3Object,
  checkFileExistence,
  write_to_csv_standard,
  path_mapping,
  checkFileExistLocal
};
