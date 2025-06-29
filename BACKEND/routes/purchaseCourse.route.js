import express from "express";
import isAuthenticated from "../middelwares/isAuthenticated.js";
import { createCheckoutSession, stripeWebhook } from "../controllers/coursePurchase.controller.js";
import { getCourseDetailWithPurchaseStatus } from "../controllers/coursePurchase.controller.js";
import { getAllPurchasedCourse } from "../controllers/coursePurchase.controller.js";

const router = express.Router();

router.route("/checkout/create-checkout-session").post(isAuthenticated, createCheckoutSession);
router.route("/webhook").post(express.raw({type:"application/json"}), stripeWebhook);
router.route("/course/:courseId/detail-with-status").get(isAuthenticated, getCourseDetailWithPurchaseStatus);

router.route("/").get(isAuthenticated, getAllPurchasedCourse);

export default router;