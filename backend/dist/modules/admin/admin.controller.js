"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const admin_service_1 = require("./admin.service");
const adminService = new admin_service_1.AdminService();
class AdminController {
    async getDashboardStats(req, res) {
        try {
            const stats = await adminService.getDashboardStats();
            return res.status(200).json({ data: stats });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Failed to retrieve admin dashboard stats' });
        }
    }
    async getUsers(req, res) {
        try {
            const users = await adminService.getUsers();
            return res.status(200).json({ data: users });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Failed to retrieve users' });
        }
    }
    async getUser(req, res) {
        try {
            const user = await adminService.getUserById(req.params.id);
            return res.status(200).json({ data: user });
        }
        catch (error) {
            return res.status(404).json({ message: error.message || 'User not found' });
        }
    }
    async updateUserRole(req, res) {
        try {
            const role = req.body.role;
            const user = await adminService.updateUserRole(req.params.id, role);
            return res.status(200).json({ message: 'User role updated', data: user });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to update user role' });
        }
    }
    async suspendUser(req, res) {
        try {
            const user = await adminService.suspendUser(req.params.id);
            return res.status(200).json({ message: 'User suspended', data: user });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to suspend user' });
        }
    }
    async unsuspendUser(req, res) {
        try {
            const user = await adminService.unsuspendUser(req.params.id);
            return res.status(200).json({ message: 'User unsuspended', data: user });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to unsuspend user' });
        }
    }
    async getPendingAds(req, res) {
        try {
            const ads = await adminService.getPendingAds();
            return res.status(200).json({ data: ads });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Failed to retrieve pending ads' });
        }
    }
    async approveAd(req, res) {
        try {
            const ad = await adminService.approveAd(req.params.id);
            return res.status(200).json({ message: 'Advertisement approved', data: ad });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to approve advertisement' });
        }
    }
    async rejectAd(req, res) {
        try {
            const ad = await adminService.rejectAd(req.params.id);
            return res.status(200).json({ message: 'Advertisement rejected', data: ad });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to reject advertisement' });
        }
    }
    async getPendingCampaigns(req, res) {
        try {
            const campaigns = await adminService.getPendingCampaigns();
            return res.status(200).json({ data: campaigns });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Failed to retrieve pending campaigns' });
        }
    }
    async approveCampaign(req, res) {
        try {
            const campaign = await adminService.approveCampaign(req.params.id);
            return res.status(200).json({ message: 'Campaign approved', data: campaign });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to approve campaign' });
        }
    }
    async rejectCampaign(req, res) {
        try {
            const campaign = await adminService.rejectCampaign(req.params.id);
            return res.status(200).json({ message: 'Campaign rejected', data: campaign });
        }
        catch (error) {
            return res.status(400).json({ message: error.message || 'Failed to reject campaign' });
        }
    }
}
exports.AdminController = AdminController;
//# sourceMappingURL=admin.controller.js.map