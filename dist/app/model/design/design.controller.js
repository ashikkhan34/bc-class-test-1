import { designService } from "./design.service.js";
const createDesignController = async (req, res) => {
    try {
        const design = await designService.createDesignService(req.body);
        res.status(201).json({
            success: true,
            message: 'design data create',
            data: design
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getAllDesignController = async (req, res) => {
    try {
        const design = await designService.getAllDesignService();
        if (!design)
            return res.status(404).json({ message: 'design data not found', success: false });
        res.status(200).json({
            success: true,
            message: 'get all design data',
            data: design
        });
    }
    catch (err) {
        console.log(err);
    }
};
const getADesignController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const design = await designService.getADesignService(id);
        if (!design)
            return res.status(404).json({ message: 'design data not found', success: false });
        res.status(200).json({
            success: true,
            message: 'get all design data',
            data: design
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updateDesignController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const design = await designService.updateDesignService(id, req.body);
        if (!design)
            return res.status(404).json({ message: 'design data not found', success: false });
        res.status(200).json({
            success: true,
            message: 'update a design data',
            data: design
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deleteDesignController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const design = await designService.deleteDesignService(id);
        if (!design)
            return res.status(404).json({ message: 'design data not found', success: false });
        res.status(200).json({
            success: true,
            message: 'delete a design data',
            data: design
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const designController = {
    createDesignController,
    getAllDesignController,
    getADesignController,
    updateDesignController,
    deleteDesignController
};
//# sourceMappingURL=design.controller.js.map