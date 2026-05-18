"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const leadController_1 = require("../controllers/leadController");
const authMiddleware_1 = __importDefault(require("../middleware/authMiddleware"));
const adminMiddleware_1 = __importDefault(require("../middleware/adminMiddleware"));
const router = express_1.default.Router();
router.route("/")
    .post(authMiddleware_1.default, leadController_1.createLead)
    .get(authMiddleware_1.default, leadController_1.getLeads);
router.route("/:id")
    .put(authMiddleware_1.default, leadController_1.updateLead)
    .delete(authMiddleware_1.default, adminMiddleware_1.default, leadController_1.deleteLead);
exports.default = router;
