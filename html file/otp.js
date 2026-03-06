function OTP(){
    let otp=""
    otp=Math.float(Math.random()*9000+1000)
    return otp
}
console.log("your otp is:",OTP());