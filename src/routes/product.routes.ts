import {Router} from "express";
import {validateId} from "../middlewares/validateId";
import {requireAuth, requireRole} from "../middlewares/auth.middleware";
import {validateBody} from "../middlewares/validate.middleware";
import {createProductSchema, updateProductSchema} from "../modules/product/product.schema";
import * as productController from "../controllers/product.controller";

const router = Router();

router.get("/", productController.getProducts);
router.get("/:id", validateId, productController.getProduct);
router.post("/", requireAuth, requireRole("ADMIN"), validateBody(createProductSchema), productController.createProduct);
router.patch("/:id", requireAuth, requireRole("ADMIN"), validateId, validateBody(updateProductSchema), productController.updateProduct);
router.delete("/:id", requireAuth, requireRole("ADMIN"), validateId, productController.deleteProduct);

export default router;