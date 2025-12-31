from django.db import models
from django.contrib.auth.models import AbstractUser
import random


class User(AbstractUser):
    is_customer = models.BooleanField(default=True)
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    profile_picture = models.ImageField(upload_to='profile_pictures/', blank=True, null=True)
    is_email_verified = models.BooleanField(default=False)
    email_otp = models.CharField(max_length=6, blank=True, null=True)
    phone_otp = models.CharField(max_length=6, blank=True, null=True)


    def generate_otp(self):
        """Generates a 6-digit OTP"""
        return str(random.randint(100000, 999999))

    def __str__(self):
        return self.username
    
    def full_name(self):
       return f"{self.first_name} {self.last_name}"

    def profile_picture_url(self):

        if self.profile_picture:

             return self.profile_picture.url
        return '/static/images/default_profile.png'



