const {PrismaClient}=require("@prisma/client")
const prisma=new PrismaClient()
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const usb=require("usb")
const nodemailer = require('nodemailer');
// const {getConnectedDevices}=require("../middleware/usbAuth")
require("dotenv").config()
const axios = require('axios');

const index=(req,res)=>{
    res.status(200).json({
        message:"hello world"
    })
}

const sendMail=async(mail,otp)=>{
 try {
    // 1. Create transporter
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.OTP_EMAIL,        // replace with your Gmail
        pass: process.env.OTP_PASSWORD,           // NOT your Gmail password
      },
    });

    // 2. Email options
    const mailOptions = {
      from: process.env.OTP_EMAIL,
      to: mail,
      subject: "otp for authentication in mail server",
      text: `your OTP is  ${otp}`,
    };

    // 3. Send email
    await transporter.sendMail(mailOptions);

    console.log('Email sent successfully');
    return true

  } catch (error) {
    console.error('Email sending error:', error);
    return error
  }
}


const TransactionMail=async(mail,otp)=>{
 try {
    // 1. Create transporter
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.OTP_EMAIL,        // replace with your Gmail
        pass: process.env.OTP_PASSWORD,           // NOT your Gmail password
      },
    });

    // 2. Email options
    const mailOptions = {
      from: process.env.OTP_EMAIL,
      to: mail,
      subject: "otp for Transaction in Net Banking",
      text: `your Transaction OTP is  ${otp}`,
    };

    // 3. Send email
    await transporter.sendMail(mailOptions);

    console.log('Email sent successfully');
    return true

  } catch (error) {
    console.error('Email sending error:', error);
    return error
  }
}

const signup=async(req,res)=>{
    if (req.method == "POST"){
        const {username,password,email,phonenumber}=req.body
        const hashpassword=await bcrypt.hash(password,10)
        const otp=Math.floor(1000 + Math.random() * 9000).toString()
        await prisma.Signup.create({
           data:{
                username:username,
                password:hashpassword,
                email:email,
                phoneNumber:phonenumber,
                productId:productId,
                vendorId:vendorId,
                otp:otp
           }
        })
        // sendMail(email,otp)
        res.status(200).json({
            "data":"success",
            "username":username
    })
    }else{
    res.status(404).json({
        "message":"method not found"
    })
}
}

const login = async (req, res) => {
  const { email, password } = req.body;
  console.log(email,password)
  // ✅ 1. Basic validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  try {
    // ✅ 2. Find user
    const user = await prisma.Signup.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // ✅ 3. Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Password incorrect' });
    }

    const alphanumericString = generateAlphanumericString(10);
    console.log(alphanumericString);
    // afer adding phone api to send sms
    mailOtp=alphanumericString.slice(0,5)
    phoneOtp=alphanumericString.slice(5)
    console.log(`mailotp:${mailOtp} , phoneotp:${phoneOtp}`)
    await prisma.login.create({
      data:{
        userDetail:user,
        Otp:alphanumericString,
        status:false
      }
    })
    sendMail(user.email,mailOtp)
    // await axios.post("http://localhost:4000/send",{
    //   number:`91${user.phoneNumber}`,
    //   message:`your second part of otp is ${phoneOtp}`})
    // ✅ 5. Create JWT token
    const token = jwt.sign(
      {
        user: user,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1d' }
    );

    // ✅ 6. Success response
    return res.status(200).json({
      success: true,
      message: 'login success',
      token:token
    });

  } catch (err) {
    console.error('[LOGIN ERROR]', err.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


const CheckOtp=async(req,res)=>{
    if (req.method == "POST"){
      const {email,otp}=req.body
      const users=await prisma.Login.findMany()
      const user=users.find((u)=>{return u.userDetail?.email === email})
      if (!user){
        return res.status(404).json({
          "message":"User not found"
        })
      }
      // ✅ 4. Check USB device
      // const devices = getConnectedDevices();
      const devices = usb.getDeviceList();
      if (!devices || devices.length === 0) {
        return res.status(404).json({ message: 'No USB devices found' });
      }

      // Get latest connected device
      const connectedDevice = devices[devices.length - 1];

      const { idVendor, idProduct } = connectedDevice.deviceDescriptor;

      // const connectedVendorId = `0x${idVendor.toString(16).padStart(4, '0')}`;
      // const connectedProductId = `0x${idProduct.toString(16).padStart(4, '0')}`;
      // if (
      //   String(user.userDetail.vendorId) !== connectedVendorId ||
      //   String(user.userDetail.productId) !== connectedProductId
      // ) {
      //   return res.status(403).json({ message: 'Unauthorized device' });
      // }
      if (user.Otp == otp ){
        await prisma.Login.update({
          where:{
            id:user.id
          },data:{
            status:true
          }
        })
        return res.status(200).json({
        "success":true,
        "user":user.userDetail.email
      })
      }else{  
        return res.status(401).json({
          "message":"Invalid Otp"
        })
      }
      
    }else{
      res.status(405).json({
        "message":"method not allowed"
      })
    }
}

const dashboard=(req,res)=>{
    res.status(200).json({
        "message":"dashboard",
        "user":req.user
    })
}


const inbox=async(req,res)=>{
    const user=req.user
    if (!user){
        res.status(403).json({
            "message":"unauthorized"
        })
    }
    const inbox=await prisma.Mails.findMany({
        where:{
            touser:user.email
        }
    })
    res.status(200).json({
        "inbox":inbox
    })
}


// const blacklistedTokens = new Map();

const blacklist = new Set(); 

const logout=async(req,res)=>{
  const user=req.user

  const users=await prisma.Login.findMany()
  const deluser=users.find((u)=>{return u.userDetail?.email === user.user.email})
  if(deluser){
    await prisma.Login.delete({
      where:{
        id:deluser.id
      }
    })
  }
  const token = req.headers.authorization?.split(' ')[1];
  blacklist.add(token);
  res.json({ message: 'Token blacklisted. Logged out.' });
};

const moneyTransfer = async (req, res) => {
  const user = req.user;

  if (!user) {
    return res.status(403).json({ success: false, message: "Unauthorized" });
  }

  const { toAccount, ifscCode, sendAmount, Description, otp } = req.body.formData || req.body;

  if (!toAccount || !ifscCode || !sendAmount || sendAmount <= 0) {
    return res.status(400).json({ success: false, message: "Invalid input" });
  }

  try {
    // 1️⃣ OTP Verification
    const otpRecord = await prisma.TOTP.findFirst({
      where: { userId: user.user.id }, // Adjust based on your user object structure
    });

    if (!otpRecord) {
      return res.status(400).json({ success: false, message: "OTP not found" });
    }

    if (otpRecord.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }

    if (otpRecord.otpCode !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // Delete OTP to prevent reuse
    await prisma.TOTP.delete({
      where: { id: otpRecord.id },
    });

    // 2️⃣ Check balance
    if (user.user.initialBalance < sendAmount) {
      return res.status(400).json({ success: false, message: "Insufficient balance" });
    }

    // 3️⃣ Execute money transfer inside a transaction
    const result = await prisma.$transaction(async (tx) => {
      const debitTransactionNumber = await getNextTransactionId(tx);

      // Debit transaction (sender)
      await tx.transections.create({
        data: {
          fromUser: {
            accountNumber: user.user.AccountNumber,
            customerName: user.user.customerName,
            email: user.user.email,
          },
          Amount: -parseInt(sendAmount),
          toUser: toAccount,
          IFSC: ifscCode,
          description: Description || "Money sent",
          transactionType: "Debit",
          transactionId: debitTransactionNumber,
        },
      });

      // Update sender balance
      const updatedSenderBalance = user.user.initialBalance - parseInt(sendAmount);
      await tx.signup.update({
        where: { email: user.user.email },
        data: { initialBalance: updatedSenderBalance },
      });

      // Check receiver (same bank)
      const receiver = await tx.signup.findUnique({
        where: { AccountNumber: toAccount },
      });

      let creditTransactionNumber = null;
      if (receiver) {
        const updatedReceiverBalance = receiver.initialBalance + parseInt(sendAmount);
        await tx.signup.update({
          where: { AccountNumber: toAccount },
          data: { initialBalance: updatedReceiverBalance },
        });

        creditTransactionNumber = await getNextTransactionId(tx);

        // Credit transaction (receiver)
        await tx.transections.create({
          data: {
            fromUser: {
              accountNumber: user.user.AccountNumber,
              customerName: user.user.customerName,
              email: user.user.email,
            },
            Amount: parseInt(sendAmount),
            toUser: toAccount,
            IFSC: ifscCode,
            description: Description || "Money received",
            transactionType: "Credit",
            transactionId: creditTransactionNumber,
          },
        });
      }

      // Generate new JWT with updated balance
      const updatedUserData = {
        ...user.user,
        initialBalance: updatedSenderBalance,
      };
      const newToken = jwt.sign(
        { user: updatedUserData },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" }
      );

      return {
        success: true,
        message: "Transfer successful",
        senderNewBalance: updatedSenderBalance,
        newToken,
        receiver: receiver
          ? {
              name: receiver.customerName,
              accountNumber: receiver.AccountNumber,
              email: receiver.email,
            }
          : null,
        debitTransactionNumber,
        creditTransactionNumber,
      };
    });

    return res.status(200).json(result);
  } catch (error) {
    console.error("Money transfer error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong during the transfer",
      error: error.message,
    });
  }
};


const userTransactions=async(req,res)=>{
    const user=req.user
    if(!user){
          return res.status(403).json({
            "message":"unauthorized"
        })
    }
    
    console.log(user?.user?.AccountNumber)
    const allTransactions = await prisma.transections.findMany();

    const filtered = allTransactions.filter(tx => {
      return tx.fromUser?.accountNumber === user?.user.AccountNumber || null;
    });
    console.log(filtered)
    return res.status(200).json({
      "success":true,
      "transactions":filtered
    })
}

const getTotp=async(req,res)=>{
  console.log("getotp worked")
   try {
    const userId = req.user.user.id // from JWT middleware
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins from now
    console.log(userId);
    // Save or update OTP
    const existingOtp = await prisma.TOTP.findFirst({
      where: {
        userId: userId
      }
    });

    if (existingOtp) {
      await prisma.TOTP.update({
        where: { id: existingOtp.id },
        data: {
          otpCode: otpCode,
          expiresAt: expiresAt,
        }
      });
    } else {
      await prisma.TOTP.create({
        data: {
          userId: userId,
          otpCode: otpCode,
          expiresAt: expiresAt,
        }
      });
    }
    console.log(otpCode)
    TransactionMail(req.user.user.email,otpCode)
    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
}

function generateAlphanumericString(length) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

async function getNextTransactionId(tx) {
  const counterName = "transactionCounter";

  // Try to find existing counter
  const existing = await tx.Counter.findUnique({
    where: { name: counterName },
  });

  if (!existing) {
    // If not found, create with seq = 1
    const newCounter = await tx.Counter.create({
      data: { name: counterName, seq: 1 },
    });
    return newCounter.seq.toString().padStart(5, "0"); // '00001'
  }

  // If found, increment it
  const updated = await tx.Counter.update({
    where: { name: counterName },
    data: { seq: { increment: 1 } },
  });

  return updated.seq.toString().padStart(5, "0"); // e.g., '00012'
}




module.exports={
    index,signup,login,dashboard,inbox,logout,CheckOtp,blacklist,moneyTransfer,userTransactions,getTotp
}