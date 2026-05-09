import { SERVICES_LIST, GET_SERVICE_BY_ID, CREATE_SERVICE, UPDATE_SERVICE, DELETE_SERVICE } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const getServicesList = async () => {
    try {
        const response = await Service.get(SERVICES_LIST);
        return response.data;
    } catch (error) {
        console.error("Get Services List api error", error);
        throw error;
    }
};

export const createService = async (serviceData) => {
    try {
        const response = await Service.post(CREATE_SERVICE, serviceData);
        return response;
    } catch (error) {
        console.error("Create Service api error", error);
        throw error;
    }
};

export const getServiceById = async (id) => {
    try {
        const response = await Service.get(`${GET_SERVICE_BY_ID}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Get Service By ID api error", error);
        throw error;
    }
};

export const updateService = async (id, serviceData) => {
    try {
        const response = await Service.put(`${UPDATE_SERVICE}/${id}`, serviceData);
        return response;
    } catch (error) {
        console.error("Update Service api error", error);
        throw error;
    }
};

export const deleteService = async (id) => {
    try {
        const response = await Service.remove(`${DELETE_SERVICE}/${id}`)
        return response;
    } catch (error) {
        console.error("Delete Service api error", error);
        throw error;
    }
};
