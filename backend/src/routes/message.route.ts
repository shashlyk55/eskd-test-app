import { Router, Request, Response } from "express";
import { validateMessage } from "../middleware/validateMessage";
import { MessageController } from "../controller/message.controller";
import { messageValidationSchema } from "../validation/message-schema";

const router: Router = Router();

router.post(
  "/",
  validateMessage(messageValidationSchema),
  MessageController.create
);
router.get("/", MessageController.getAll);

export default router;
