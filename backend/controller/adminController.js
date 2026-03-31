const session=require("express-session")
const {getConnectedDevices}=require("../middleware/usbAuth")
const bcrypt=require("bcrypt")
const {PrismaClient}=require("@prisma/client")
const usb = require('usb');
// const { use } = require("react")
const prisma=new PrismaClient()
const index=(req,res)=>{
    const {email,password}=req.body
    if (email == "admin" && password == "admin") {
       req.session.admin=email
       return res.status(200).json({
        "success":true,
        "message":"login Successfull"
       })
    }
    console.log("login failed")
    return res.status(401).json({
        "success":false,
        "message":"Login failed"
    })
}

const sessionAuth=(req,res)=>{
  if (req.session.admin){
    return res.status(200).json({
      authenticated:true,user:req.session.admin
    })
  }else{
    return res.status(401).json({
      authenticated:false
    })
  }
}

const physicalkey = (req, res) => {
  const devices = getConnectedDevices();

  console.log("Connected Devices:", devices);

  if (!devices || devices.length === 0) {
    return res.status(404).json({
      status: false,
      message: "USB not found"
    });
  }

  // Get latest connected device
  const latestDevice = devices[devices.length - 1];

  return res.status(200).json({
    status: true,
    vendorId: latestDevice.vendorId,
    productId: latestDevice.productId
  });
};


const CreateUser=async(req,res)=>{
    if (req.method == "POST"){
        const {accountNumber,customerName,dateofbirth,phoneNumber,email,username,password,accountOpeningDate,initialBalance,address,vendorId,productId}=req.body
        const data=req.body
        if (vendorId == null || productId == null) {
            return res.status(401).json({
                "message":"USB not found"
            })
        }
        const hashpassword=await bcrypt.hash(password,10)
        // const otp=Math.floor(1000 + Math.random() * 9000).toString()
        await prisma.Signup.create({
          data:{
              ...data,
              password:hashpassword,
              DateOfBirth:new Date(data.DateOfBirth),
              Openingdate:new Date(data.Openingdate),
              initialBalance:parseInt(data.initialBalance)
          }
        })
        return res.status(200).json({
            "status":true,
            "username":username
      })
    }else{
    res.status(404).json({
        "message":"method not found"
    })
}
}

const viewCustomers=async(req,res)=>{
  const data=await prisma.Signup.findMany()
  return res.status(200).json({
    data:data
  })
}

const logout=(req,res)=>{
  if(req.session.admin){
    req.session.destroy()
    return res.status(200).json({
      "status":true
    })
  }else{ 
    req.session.destroy()
    return res.status(200).json({
      "status":true
    })
  }
}

const viewaccountHolders=async(req,res)=>{
  const val=await prisma.signup.findMany()
  return res.status(200).json({
    data:val
  })
}


const BankDeposit=async(req,res)=>{
    const {account,amount,date,method,type}=req.body
    console.log(`amount:${amount}`)
    const user=await prisma.signup.findFirst({
      where:{
        AccountNumber:account
      }
    })
    userJson={
      accountNumber:user.AccountNumber,
      customerName:user.customerName,
      email:user.email
    }
    if (type == "deposit"){
      Ttype = "Credit"
      des="amount is credited using deposit method"
      await prisma.signup.update({
        where:{
          AccountNumber:user.AccountNumber
        },
        data:{
          initialBalance:user.initialBalance+parseInt(amount)
        }
      })
    }else if(type == "withdraw"){
      Ttype = "Debit"
      des="amount is debited using withdraw method"
      await prisma.signup.update({
        where:{
          AccountNumber:user.AccountNumber
        },
        data:{
          initialBalance:user.initialBalance-parseInt(amount)
        }
      })
    }
    await prisma.transections.create({
      data:{
        fromUser:userJson,
        Amount:parseInt(amount),
        toUser:"Bank",
        transactionType:Ttype,
        description:des,
        transactionId:await getNextTransactionId(prisma)
      }
    })
    return res.status(200).json({
      "status":true
    })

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




module.exports={index,physicalkey,CreateUser,sessionAuth,viewCustomers,logout,BankDeposit,viewaccountHolders}
