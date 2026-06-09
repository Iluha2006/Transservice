import {callbackRequest, login, logout, politics, profile, register, search} from '@/routes';

export const appRoutes = {
    login,
    logout,
    profile,
    register,
    search,
    callbackRequest,
    phone: (tel: string) => `tel:${tel}`,
    dataProcessingPolicy: () => politics.url(),
};
