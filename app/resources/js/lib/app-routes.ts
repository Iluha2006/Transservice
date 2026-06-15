import {callbackRequest, login, logout, politics, profile, register, search} from '@/routes';
import { index as productsIndex } from '@/routes/products';

export const appRoutes = {
    login,
    logout,
    profile,
    register,
    search,
    callbackRequest,
    products: productsIndex,
    phone: (tel: string) => `tel:${tel}`,
    dataProcessingPolicy: () => politics.url(),
};
