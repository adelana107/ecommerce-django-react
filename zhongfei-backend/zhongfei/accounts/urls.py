from django.urls import path  
from .views import CustomerSignupView, CustomerProfileView, CustomTokenObtainPairView

from rest_framework_simplejwt.views import TokenRefreshView
from .views import SendEmailOTPView, VerifyEmailOTPView

urlpatterns = [
   
     path('signup/', CustomerSignupView.as_view(), name='customer-signup'),
    path('login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
     path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
     path('profile/', CustomerProfileView.as_view(), name='customer-profile'),
     path('send-email-otp/', SendEmailOTPView.as_view(), name='send-email-otp'),
    path('verify-email-otp/', VerifyEmailOTPView.as_view(), name='verify-email-otp'),

    
]