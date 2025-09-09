import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import getEnvironmentVariables, { EnvLabel } from "../config/env-variables";


export interface IQueryParams {
  [key: string]: string | number;
}

type TServiceCall = {
  endpoint: string;
  method: string;
  body?: any;
  pathParams?: string | number;
  queryParams?: IQueryParams;
};

export function getHeaders() {
  const headers: { [key: string]: string } = {
    Accept: "application/json",
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, PUT, OPTIONS, DELETE",
    "Access-Control-Allow-Headers": "*",
  };
  return headers;
}

export const generateApiEndPoint = ({
  endpoint,
  pathParams,
  queryParams,
}: {
  endpoint: string;
  pathParams?: string | number;
  queryParams?: IQueryParams;
}) => {
  const baseURL = getEnvironmentVariables(EnvLabel.url);

// let baseURL = process.env.API_URL;
console.log("env url:",baseURL); 
let url = baseURL + `/${endpoint}`;
console.log("final url",url)
  if(pathParams) url = `${url}/${pathParams}`
  if(queryParams){
    const params: string[] = [];
    for(const [key,value] of Object.entries(queryParams)){
      params.push(`${key}=${value}`);
    }
    if(params.length > 0) url = `${url}?${params.join("&")}`;
  }
  return url;
};


export default async function ServiceCall({
  endpoint,
  method,
  body,
  pathParams = "",
  queryParams = {},
}:TServiceCall) {
  const url = generateApiEndPoint({endpoint,pathParams,queryParams});
  const headers = getHeaders();
  const options: AxiosRequestConfig<any> = {
    method,
    headers
  };
  if(body) options.data = body;
  try{
    const response: AxiosResponse = await axios({
      url,
      ...options,
    });
    return {
      status: response.status,
      data: response.data,
    }
  } catch(error:any){
    const responseStatus = error;
    
    return{
      status: "something went wrong try again!!",
      data: responseStatus.message,
    };
  }
}

// err.response.data
// err.response.status as number