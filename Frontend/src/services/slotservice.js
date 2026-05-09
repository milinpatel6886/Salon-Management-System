import { SLOTS_LIST, GENERATE_SLOTS, DELETE_SLOT } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const getSlotsList = async () => {
    try {
        const response = await Service.get(SLOTS_LIST);
        return response.data;
    } catch (error) {
        console.error("Get Slots List api error", error);
        throw error;
    }
};

export const generateSlots = async (slotData) => {
    try {
        const response = await Service.post(GENERATE_SLOTS, slotData);
        return response;
    } catch (error) {
        console.error("Generate Slots api error", error);
        throw error;
    }
};

export const deleteSlot = async (id) => {
    try {
        const response = await Service.remove(`${DELETE_SLOT}/${id}`)
        return response;
    } catch (error) {
        console.error("Delete Slot api error", error);
        throw error;
    }
};
