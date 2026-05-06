import { createBrowserRouter } from 'react-router';

// Auth screens
import WelcomeScreen from './screens/auth/WelcomeScreen';
import IntroScreen from './screens/auth/IntroScreen';
import LoginScreen from './screens/auth/LoginScreen';
import SignupScreen from './screens/auth/SignupScreen';
import ForgotPasswordScreen from './screens/auth/ForgotPasswordScreen';
import LocationPermissionScreen from './screens/auth/LocationPermissionScreen';
import NotificationPermissionScreen from './screens/auth/NotificationPermissionScreen';

// Home screens
import HomeScreen from './screens/home/HomeScreen';
import LocationSelectorScreen from './screens/home/LocationSelectorScreen';
import SearchScreen from './screens/home/SearchScreen';

// Discovery screens
import RestaurantListScreen from './screens/discovery/RestaurantListScreen';
import RestaurantGridScreen from './screens/discovery/RestaurantGridScreen';
import RestaurantMapScreen from './screens/discovery/RestaurantMapScreen';
import CuisineFilterScreen from './screens/discovery/CuisineFilterScreen';
import AdvancedFilterScreen from './screens/discovery/AdvancedFilterScreen';
import SortingScreen from './screens/discovery/SortingScreen';
import TrendingDishesScreen from './screens/discovery/TrendingDishesScreen';
import ChefRecommendedScreen from './screens/discovery/ChefRecommendedScreen';
import DealsOffersScreen from './screens/discovery/DealsOffersScreen';

// Restaurant detail screens
import RestaurantDetailScreen from './screens/restaurant/RestaurantDetailScreen';
import MenuScreen from './screens/restaurant/MenuScreen';
import DishDetailScreen from './screens/restaurant/DishDetailScreen';
import ReviewsScreen from './screens/restaurant/ReviewsScreen';
import RestaurantGalleryScreen from './screens/restaurant/RestaurantGalleryScreen';
import RestaurantInfoScreen from './screens/restaurant/RestaurantInfoScreen';

// Cart & Order screens
import CartScreen from './screens/cart/CartScreen';
import AddressSelectionScreen from './screens/cart/AddressSelectionScreen';
import AddAddressScreen from './screens/cart/AddAddressScreen';
import SavedAddressesScreen from './screens/cart/SavedAddressesScreen';

// Checkout screens
import CheckoutScreen from './screens/checkout/CheckoutScreen';
import CouponScreen from './screens/checkout/CouponScreen';
import PaymentMethodScreen from './screens/checkout/PaymentMethodScreen';
import UPIPaymentScreen from './screens/checkout/UPIPaymentScreen';
import CardPaymentScreen from './screens/checkout/CardPaymentScreen';
import WalletPaymentScreen from './screens/checkout/WalletPaymentScreen';
import OrderConfirmationScreen from './screens/checkout/OrderConfirmationScreen';

// Order tracking screens
import OrderPlacedScreen from './screens/tracking/OrderPlacedScreen';
import PreparingFoodScreen from './screens/tracking/PreparingFoodScreen';
import DeliveryPartnerAssignedScreen from './screens/tracking/DeliveryPartnerAssignedScreen';
import LiveTrackingScreen from './screens/tracking/LiveTrackingScreen';
import DeliveryProgressScreen from './screens/tracking/DeliveryProgressScreen';
import RateDeliveryScreen from './screens/tracking/RateDeliveryScreen';
import OrderFeedbackScreen from './screens/tracking/OrderFeedbackScreen';

// Dine-in screens
import DineOutDiscoveryScreen from './screens/dineout/DineOutDiscoveryScreen';
import ReservationScreen from './screens/dineout/ReservationScreen';
import DateTimePickerScreen from './screens/dineout/DateTimePickerScreen';
import GuestCountScreen from './screens/dineout/GuestCountScreen';
import TableAvailabilityScreen from './screens/dineout/TableAvailabilityScreen';
import SeatingLayoutScreen from './screens/dineout/SeatingLayoutScreen';
import ReservationConfirmationScreen from './screens/dineout/ReservationConfirmationScreen';
import ReservationSuccessScreen from './screens/dineout/ReservationSuccessScreen';

// Profile screens
import ProfileScreen from './screens/profile/ProfileScreen';
import OrderHistoryScreen from './screens/profile/OrderHistoryScreen';
import ReservationHistoryScreen from './screens/profile/ReservationHistoryScreen';
import SavedRestaurantsScreen from './screens/profile/SavedRestaurantsScreen';
import FavoriteDishesScreen from './screens/profile/FavoriteDishesScreen';
import MyReviewsScreen from './screens/profile/MyReviewsScreen';
import SavedPaymentsScreen from './screens/profile/SavedPaymentsScreen';
import SettingsScreen from './screens/profile/SettingsScreen';
import NotificationSettingsScreen from './screens/profile/NotificationSettingsScreen';
import HelpSupportScreen from './screens/profile/HelpSupportScreen';
import EditProfileScreen from './screens/profile/EditProfileScreen';

// Additional screens
import TrendingRestaurantsScreen from './screens/home/TrendingRestaurantsScreen';
import FeaturedRestaurantsScreen from './screens/home/FeaturedRestaurantsScreen';
import PopularCuisinesScreen from './screens/home/PopularCuisinesScreen';
import NearbyRestaurantsScreen from './screens/home/NearbyRestaurantsScreen';
import SponsoredScreen from './screens/home/SponsoredScreen';
import FlashDealsScreen from './screens/home/FlashDealsScreen';
import PopularNearYouScreen from './screens/home/PopularNearYouScreen';
import TrendingNowScreen from './screens/home/TrendingNowScreen';

// Layout
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { index: true, element: <WelcomeScreen /> },
      { path: 'intro', element: <IntroScreen /> },
      { path: 'login', element: <LoginScreen /> },
      { path: 'signup', element: <SignupScreen /> },
      { path: 'forgot-password', element: <ForgotPasswordScreen /> },
      { path: 'location-permission', element: <LocationPermissionScreen /> },
      { path: 'notification-permission', element: <NotificationPermissionScreen /> },
    ],
  },
  {
    path: '/app',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'location', element: <LocationSelectorScreen /> },
      { path: 'search', element: <SearchScreen /> },
      
      // Discovery
      { path: 'restaurants', element: <RestaurantListScreen /> },
      { path: 'restaurants/grid', element: <RestaurantGridScreen /> },
      { path: 'restaurants/map', element: <RestaurantMapScreen /> },
      { path: 'filters/cuisine', element: <CuisineFilterScreen /> },
      { path: 'filters/advanced', element: <AdvancedFilterScreen /> },
      { path: 'filters/sort', element: <SortingScreen /> },
      { path: 'trending-dishes', element: <TrendingDishesScreen /> },
      { path: 'chef-recommended', element: <ChefRecommendedScreen /> },
      { path: 'deals', element: <DealsOffersScreen /> },
      
      // Restaurant
      { path: 'restaurant/:id', element: <RestaurantDetailScreen /> },
      { path: 'restaurant/:id/menu', element: <MenuScreen /> },
      { path: 'restaurant/:id/dish/:dishId', element: <DishDetailScreen /> },
      { path: 'restaurant/:id/reviews', element: <ReviewsScreen /> },
      { path: 'restaurant/:id/gallery', element: <RestaurantGalleryScreen /> },
      { path: 'restaurant/:id/info', element: <RestaurantInfoScreen /> },
      
      // Cart & Address
      { path: 'cart', element: <CartScreen /> },
      { path: 'address/select', element: <AddressSelectionScreen /> },
      { path: 'address/add', element: <AddAddressScreen /> },
      { path: 'address/saved', element: <SavedAddressesScreen /> },
      
      // Checkout
      { path: 'checkout', element: <CheckoutScreen /> },
      { path: 'checkout/coupon', element: <CouponScreen /> },
      { path: 'checkout/payment', element: <PaymentMethodScreen /> },
      { path: 'checkout/payment/upi', element: <UPIPaymentScreen /> },
      { path: 'checkout/payment/card', element: <CardPaymentScreen /> },
      { path: 'checkout/payment/wallet', element: <WalletPaymentScreen /> },
      { path: 'order/confirmation', element: <OrderConfirmationScreen /> },
      
      // Order Tracking
      { path: 'order/placed', element: <OrderPlacedScreen /> },
      { path: 'order/preparing', element: <PreparingFoodScreen /> },
      { path: 'order/partner-assigned', element: <DeliveryPartnerAssignedScreen /> },
      { path: 'order/tracking', element: <LiveTrackingScreen /> },
      { path: 'order/progress', element: <DeliveryProgressScreen /> },
      { path: 'order/rate', element: <RateDeliveryScreen /> },
      { path: 'order/feedback', element: <OrderFeedbackScreen /> },
      
      // Dine-out
      { path: 'dineout', element: <DineOutDiscoveryScreen /> },
      { path: 'dineout/restaurant/:id', element: <ReservationScreen /> },
      { path: 'dineout/datetime', element: <DateTimePickerScreen /> },
      { path: 'dineout/guests', element: <GuestCountScreen /> },
      { path: 'dineout/availability', element: <TableAvailabilityScreen /> },
      { path: 'dineout/seating', element: <SeatingLayoutScreen /> },
      { path: 'dineout/confirm', element: <ReservationConfirmationScreen /> },
      { path: 'dineout/success', element: <ReservationSuccessScreen /> },
      
      // Profile
      { path: 'profile', element: <ProfileScreen /> },
      { path: 'profile/edit', element: <EditProfileScreen /> },
      { path: 'profile/orders', element: <OrderHistoryScreen /> },
      { path: 'profile/reservations', element: <ReservationHistoryScreen /> },
      { path: 'profile/saved', element: <SavedRestaurantsScreen /> },
      { path: 'profile/favorites', element: <FavoriteDishesScreen /> },
      { path: 'profile/reviews', element: <MyReviewsScreen /> },
      { path: 'profile/payments', element: <SavedPaymentsScreen /> },
      { path: 'profile/settings', element: <SettingsScreen /> },
      { path: 'profile/notifications', element: <NotificationSettingsScreen /> },
      { path: 'profile/help', element: <HelpSupportScreen /> },
      
      // Additional
      { path: 'trending', element: <TrendingRestaurantsScreen /> },
      { path: 'featured', element: <FeaturedRestaurantsScreen /> },
      { path: 'cuisines', element: <PopularCuisinesScreen /> },
      { path: 'nearby', element: <NearbyRestaurantsScreen /> },
      { path: 'sponsored', element: <SponsoredScreen /> },
      { path: 'flash-deals', element: <FlashDealsScreen /> },
      { path: 'popular-near-you', element: <PopularNearYouScreen /> },
      { path: 'trending-now', element: <TrendingNowScreen /> },
    ],
  },
]);
