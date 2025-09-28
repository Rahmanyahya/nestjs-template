import { diskStorage } from "multer";
import { extname } from "path";

export const multerConfig = {
  storage: diskStorage({
    destination: "./uploads",
    filename: (_req, file, cb) => {
      const randomName = Date.now() + extname(file.originalname);
      cb(null, randomName);
    },
  }),
};
