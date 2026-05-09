import { GALLERY_LIST, ADD_GALLERY_IMAGE, DELETE_GALLERY_IMAGE } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const getGalleryList = async () => {
    try {
        const response = await Service.get(GALLERY_LIST);
        return response.data;
    } catch (error) {
        console.error("Get Gallery List api error", error);
        throw error;
    }
};

export const addGalleryImage = async (formData) => {
    try {
        const response = await Service.post(ADD_GALLERY_IMAGE, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response;
    } catch (error) {
        console.error("Add Gallery Image api error", error);
        throw error;
    }
};

export const deleteGalleryImage = async (id) => {
    try {
        const response = await Service.remove(`${DELETE_GALLERY_IMAGE}/${id}`)
        return response;
    } catch (error) {
        console.error("Delete Gallery Image api error", error);
        throw error;
    }
};
