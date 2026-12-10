import {Router} from "express";
import {validateId} from "../middlewares/validateId";
import * as productController from "../controllers/product.controller";

const router = Router();

router.get("/", productController.getProducts);
router.post("/", productController.createProduct);
router.get("/:id", validateId, productController.getProduct);
router.patch("/:id", validateId, productController.updateProduct);
router.delete("/:id", validateId, productController.deleteProduct);

export default router;