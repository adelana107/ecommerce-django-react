from rest_framework import generics, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import CustomerSignupSerializer,  CustomerProfileSerializer
from .serializers import VerifyEmailSerializer
from .utils import send_email_otp
from .models import User
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer


class CustomerSignupView(generics.CreateAPIView):
    serializer_class = CustomerSignupSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        send_email_otp(user)
        return Response({"message": "Customer account created successfully and also OTP sent to your email and phone for verification."}, status=status.HTTP_201_CREATED)


class CustomerProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = CustomerProfileSerializer
    permission_classes = [permissions.IsAuthenticated]  # only logged-in users can access

    def get_object(self):
        return self.request.user
    


class SendEmailOTPView(APIView):
    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        send_email_otp(user)
        return Response({"message": "OTP sent to email."}, status=status.HTTP_200_OK)

class VerifyEmailOTPView(APIView):
    def post(self, request):
        serializer = VerifyEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = User.objects.get(email=request.data['email'])
        user.is_email_verified = True
        user.email_otp = ''
        user.save()
        return Response({"message": "Email verified successfully."}, status=status.HTTP_200_OK)
    
    

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer