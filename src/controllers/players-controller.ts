import { Request, Response } from "express";
import { editPlayerService, getPlayerService, insertPlayerService, removePlayerService } from "../services/players-service";
import { StatisticsModel } from "../models/statistics-model";

export const getPlayer = async (req: Request, res: Response) => {
  const response = await getPlayerService();

  res.status(response.statusCode).json(response);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const playerId = parseInt(req.params.id);

  const response = await getPlayerService(playerId);

  res.status(response.statusCode).json(response);
};

export const postPlayer = async (req: Request, res: Response) => {
  const response = await insertPlayerService(req.body);

  res.status(response.statusCode).json(response);
};

export const deletePlayer = async (req: Request, res: Response) => {
  const playerId = parseInt(req.params.id);
  const response = await removePlayerService(playerId);

  res.status(response.statusCode).json(response);
};

export const updatePlayer = async (req: Request, res: Response) => {
  const playerId = parseInt(req.params.id);
  const editedStatistics: StatisticsModel = req.body
  const response = await editPlayerService(playerId, editedStatistics)
  res.status(response.statusCode).json(response)
};
