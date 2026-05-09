import { DASHBOARD_DATA } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const getDashboardData = async () => {
    try {
        const response = await Service.get(DASHBOARD_DATA);
        return response.data;
    } catch (error) {
        console.error("Get Dashboard Data api error", error);
        throw error;
    }
};
