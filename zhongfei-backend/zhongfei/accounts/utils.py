# accounts/utils.py
from django.core.mail import send_mail

def send_email_otp(user):
    otp = user.generate_otp() 
    user.email_otp = otp
    user.save()
    send_mail(
        'Your Email Verification Code',
        f'Your OTP is {otp}',
        'noreply@zhonfeiInt.com',  
        [user.email],
        fail_silently=False,
    )
