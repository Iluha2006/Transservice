import { index as checkoutIndex, store as checkoutStore, success as checkoutSuccess }
    from '@/actions/App/Http/Controllers/CheckoutController';
import { create as passwordSetupCreate, store as passwordSetupStore }
    from '@/actions/App/Http/Controllers/PasswordSetupController';
import {about, callbackRequest, contacts, forBuyers, forFleets, forSuppliers, home, login, logout, maintenance, paymentDelivery, politics, productRequest, profile, register, search, warrantyReturns} from '@/routes';
import { index as cartIndex, add as cartAdd, update as cartUpdate, remove as cartRemove, clear as cartClear } from '@/routes/cart';
import { filter as productsFilter, index as productsIndex, show as productShow } from '@/routes/products';
import profileRoutes from '@/routes/profile';

export const appRoutes = {
    about,
    contacts,
    forBuyers,
    forFleets,
    forSuppliers,
    home,
    login,
    logout,
    maintenance,
    paymentDelivery,
    profile,
    profileDocuments: profileRoutes.documents,
    profileOrders: profileRoutes.orders,
    profileOrderShow: profileRoutes.orders.show,
    profileOrderCancel: profileRoutes.orders.cancel,
    profileReconciliation: profileRoutes.reconciliation,
    profileReconciliationSend: profileRoutes.reconciliation.send,
    register,
    search,
    warrantyReturns,
    callbackRequest,
    productRequest,
    products: productsIndex,
    productsFilter,
    productShow,
    cart: {
        index: cartIndex,
        add: cartAdd,
        update: cartUpdate,
        remove: cartRemove,
        clear: cartClear,
    },
    checkout: {
        index: checkoutIndex,
        store: checkoutStore,
        success: checkoutSuccess,
    },
    passwordSetup: {
        create: passwordSetupCreate,
        store: passwordSetupStore,
    },
    phone: (tel: string) => `tel:${tel}`,
    dataProcessingPolicy: () => politics.url(),
};
