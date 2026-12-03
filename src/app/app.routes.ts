import { Routes } from '@angular/router';
import { GuestLayout } from './layout/guest-layout/guest-layout';
import { Home } from './guest/home/home';
import { About } from './guest/about-us/about-us';
import { ViewProducts } from './guest/view-products/view-products';
import { ProductCategories } from './guest/product-categories/product-categories';
import { ProductDetails } from './guest/product-details/product-details';
import { Login } from './guest/login/login';

import { Contact } from './guest/contact-us/contact-us';
import { Faq } from './guest/frequently-questions/frequently-questions';
import { UserLayout } from './layout/user-layout/user-layout';
import { UserDashboard } from './user/user-dashboard/user-dashboard';
import { MyProfile } from './user/my-profile/my-profile';
import { BrowseProducts } from './user/browse-products/browse-products';
import { AddToWishlist } from './user/add-to-wishlist/add-to-wishlist';
import { AddToCart } from './user/add-to-cart/add-to-cart';
import { PlaceOrder } from './user/place-order/place-order';
import { trackOrder } from './user/track-order/track-order';
import { CancelOrder } from './user/cancel-order/cancel-order';
import { OrderHistory } from './user/order-history/order-history';
import { GiveFeedback } from './user/give-feedback/give-feedback';
import { Logout } from './user/logout/logout';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { AdminLogin } from './admin/admin-login/admin-login';
import { ManageProduct } from './admin/manage-product/manage-product';
import { ManageCategories } from './admin/manage-categories/manage-categories';
import { ManageOrders } from './admin/manage-orders/manage-orders';
import { ManagePayments } from './admin/manage-payments/manage-payments';
import { ManageInventory } from './admin/manage-inventory/manage-inventory';
import { Review } from './admin/review/review';
import { ManageeOffers } from './admin/managee-offers/managee-offers';
import { ManageQueries } from './admin/manage-queries/manage-queries';
import { GenerateReports } from './admin/generate-reports/generate-reports';
import { ManageUsers } from './admin/manage-users/manage-users';
import { Signup } from './guest/registration/registration';

export const routes: Routes = [
    {
        path: "",
        component: GuestLayout,
        children: [
            { path: 'home', redirectTo: '', pathMatch: 'full' },
            { path: '', component: Home },
            { path: 'about-us', component: About },
            { path: 'view-products', component: ViewProducts },
            { path: 'product-categories', component: ProductCategories },
            { path: 'product-details', component: ProductDetails },
            { path: 'login', component: Login },
            { path: 'registration', component: Signup },
            { path: 'contact-us', component: Contact },
            { path: 'frequently-questions', component: Faq },

        ]
    },

    {
        path: "user",
        component: UserLayout,
        children: [
            { path: '', component: Home },
            { path: 'user-dashboard', component: UserDashboard },
            { path: 'my-profile', component: MyProfile },
            { path: 'browse-products', component: BrowseProducts },
            { path: 'add-to-wishlist', component: AddToWishlist },
            { path: 'add-to-cart', component: AddToCart },
            { path: 'place-order', component: PlaceOrder },
            { path: 'track-order', component: trackOrder },
            { path: 'cancel-order', component: CancelOrder },
            { path: 'order-history', component: OrderHistory },
            { path: 'give-feedback', component: GiveFeedback },
            { path: 'logout', component: Logout },
        ]
    },

    {
        path: "admin",
        component: AdminLayout,
        children: [
            { path: '', redirectTo: 'admin-dashboard', pathMatch: 'full' },
            { path: 'admin-dashboard', component: AdminDashboard },
            { path: 'admin-login', component: AdminLogin },
            { path: 'manage-product', component: ManageProduct },
            { path: 'manage-categories', component: ManageCategories },
            { path: 'manage-orders', component: ManageOrders },
            { path: 'manage-payments', component: ManagePayments },
            { path: 'manage-inventory', component: ManageInventory },
            { path: 'review', component: Review },
            { path: 'managee-offers', component: ManageeOffers },
            { path: 'manage-queries', component: ManageQueries },
            { path: 'generate-reports', component: GenerateReports },
            { path: 'manage-users', component: ManageUsers },
            { path: 'logout', component: Logout },
        ]
    },
];
