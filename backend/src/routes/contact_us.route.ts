import ContactUsController from "../controllers/contact_us.controller";
import { Router } from "express";
const router = Router();

router.post(`/`, ContactUsController.addContactUs);
router.get(`/`, ContactUsController.getContactUs);
router.delete(`/:id`, ContactUsController.deleteContactUs);


const ContactUsRoutes = router;

export default ContactUsRoutes;
