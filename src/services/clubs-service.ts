import { HttpResponse } from "../models/response-model";
import { findAllClubs } from "../repositories/club-repository";
import * as Http from "../utils/http-helper";

export const getClubService = async (): Promise<HttpResponse> => {
  const data = await findAllClubs();
  let response = null;

  if (!data) {
    response = Http.noContent();
  } else {
    response = Http.ok(data);
  }
  return response;
};
