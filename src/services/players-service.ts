import { PlayerModel } from "../models/player-model";
import { HttpResponse } from "../models/response-model";
import { StatisticsModel } from "../models/statistics-model";
import { editPlayer, findAllPlayers, findPlayerById, insertPlayer, removePlayer } from "../repositories/players-repository";
import * as Http from "../utils/http-helper";

export const getPlayerService = async (id?: number): Promise<HttpResponse> => {
  let data = null;
  // id? data = await findPlayerById(id) : data = await findAllPlayers()

  if (id) {
    data = await findPlayerById(id);
  } else {
    data = await findAllPlayers();
  }
  let response = null;

  if (!data) {
    response = Http.noContent();
  } else {
    response = Http.ok(data);
  }
  return response;
};

export const insertPlayerService = async (player: PlayerModel): Promise<HttpResponse> => {
  let response = null;

  if (Object.keys(player).length === 6) {
    await insertPlayer(player);
    response = Http.created();
  } else {
    response = Http.badRequest();
  }
  return response;
};

export const removePlayerService = async (id: number): Promise<HttpResponse> => {
    let response = null
    const bool = await removePlayer(id)

    if(bool){
        response = Http.ok( "Player removed successfully")
    } else {
        response = Http.badRequest()     
    }
    return response
}

export const editPlayerService = async (id: number, editedStatistics: StatisticsModel): Promise<HttpResponse> => {
    if (Object.keys(editedStatistics).length !== 7) {
        return Http.badRequest()
    }
    const player = await editPlayer(id, editedStatistics)
    let response = null
    if (player !== undefined){
        response = Http.ok(player)
    } else {
        response = Http.badRequest()
    }
    return response
}