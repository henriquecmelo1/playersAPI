import { HttpResponse, StatusCode } from "../models/response-model";

export const ok = (data: any): HttpResponse => {
  return {
    statusCode: StatusCode.OK,
    body: data,
  };
};

export const noContent = (): HttpResponse => {
    return {
        statusCode: StatusCode.NO_CONTENT,
        body: null
    }
}

export const created = (): HttpResponse => {
  return {
    statusCode: StatusCode.CREATED,
    body: "Created successfully",
  };
};

export const badRequest = (): HttpResponse => {
  return {
    statusCode: StatusCode.BAD_REQUEST,
    body: null,
  };
};
