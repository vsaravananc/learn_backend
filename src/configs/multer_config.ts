import multer from "multer";

const storage: multer.StorageEngine
    = multer.diskStorage({
        destination(req, file, callback) {
            callback(null, "./uploads")
        },
        filename(req, file, callback) {
            const c: string = new Date().getMilliseconds().toString();
            const name = c + '.' + file.originalname.split('.')[1]
            callback(null, name);
        },
    });

export const upload: multer.Multer = multer(
    {
        storage: storage,
        fileFilter(req, file, callback) {
            const allowedTypes = [
                "image/png",
                "image/jpeg",
                "image/webp",
                "image/jpg"
            ];
            if (allowedTypes.includes(file.mimetype)) {
                callback(null, true);
            } else {
                callback(
                    new Error( "Only PNG, JPG, WEBP and JPEG images are allowed!")
                );
            }
        },
    }
)
