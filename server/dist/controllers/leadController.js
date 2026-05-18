"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLead = exports.deleteLead = exports.getLeads = exports.createLead = void 0;
const Lead_1 = __importDefault(require("../models/Lead"));
// CREATE LEAD
const createLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, status, source } = req.body;
        const lead = yield Lead_1.default.create({
            name,
            email,
            status,
            source
        });
        res.status(201).json(lead);
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
});
exports.createLead = createLead;
// GET LEADS
const getLeads = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;
        const search = req.query.search;
        const status = req.query.status;
        const source = req.query.source;
        const sort = req.query.sort;
        const filter = {};
        // SEARCH
        if (search) {
            filter.$or = [
                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    email: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }
        // FILTERS
        if (status) {
            filter.status = status;
        }
        if (source) {
            filter.source = source;
        }
        // SORT
        const sortOption = sort === "oldest"
            ? { createdAt: 1 }
            : { createdAt: -1 };
        const leads = yield Lead_1.default.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);
        const total = yield Lead_1.default.countDocuments(filter);
        res.json({
            leads,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalLeads: total
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
});
exports.getLeads = getLeads;
// DELETE LEAD
const deleteLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const lead = yield Lead_1.default.findById(req.params.id);
        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }
        yield lead.deleteOne();
        res.json({
            message: "Lead deleted"
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
});
exports.deleteLead = deleteLead;
// UPDATE LEAD
const updateLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const lead = yield Lead_1.default.findById(req.params.id);
        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }
        const updatedLead = yield Lead_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true
        });
        res.json(updatedLead);
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
});
exports.updateLead = updateLead;
