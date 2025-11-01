// const multer = require("multer");
// const path = require("path");

// const storage = multer.diskStorage({
//   destination: "./uploads/",
//   filename: function (res, req, cb) {
//     cb(null, `${Date.now()}${path.extname(file.originalname)}`);
//   },
// });

// const imageFilter = (req,res,cb) => {
//     if(file.mimetype.statsWith('image')){
//         cb(null,true)
//     }
//     else {
//         cb(new Error('only Images files are allowed' ,false));
//     }
// }


// const uplaod = multer({
//     storage :storage,
//     limits : {fieldSize : 1 *  1024 * 1024 }, // limit 1 mb
//     fileFilter : imageFilter
// }).single('image');


// module.exports = uplaod;

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}${path.extname(file.originalname)}`);
  },
});

// Image filter (only images allowed)
const imageFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// Multer setup
const upload = multer({
  storage: storage,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1 MB limit
  fileFilter: imageFilter,
}).single("image"); // field name must match frontend/postman

module.exports = upload;