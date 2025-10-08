import type { Request, Response } from 'express';
import ServiceModel from '../models/service.js';

const serviceModel = new ServiceModel();

export default class ServiceController {
    async create(req: Request, res: Response) {
        try {
            const newService = await serviceModel.create(req.body);
            res.status(201).json(newService);
        } catch (error) {
            res.status(500).json({ success: false, statusCode: 500, body: { text: "Erro ao criar serviço." } });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const services = await serviceModel.findAll();
            res.status(200).json(services);
        } catch (error) {
            res.status(500).json({ success: false, statusCode: 500, body: { text: "Erro ao listar serviços." } });
        }
    }
}