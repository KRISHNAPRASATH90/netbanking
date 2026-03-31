// const axios=require("axios")
// var qs = require('qs');
// routes.post("/sms",async(req,res)=>{
//     const {mobile,otp}=req.body
//     console.log(mobile,otp)

//     var data = qs.stringify({
//         "token": process.env.TOKEN_ID,
//         "to": `91${mobile}`,
//         "body": `your OTP is ${otp}`
//     });

//     var config = {
//       method: 'post',
//       url: `https://api.ultramsg.com/${process.env.iNSTANCE_ID}/messages/chat`,
//       headers: {  
//         'Content-Type': 'application/x-www-form-urlencoded'
//       },
//       data : data
// };

//     axios(config)
//     .then(function (response) {
//       console.log(JSON.stringify(response.data));
//     })
//     .catch(function (error) {
//       console.log(error);
//     });
// })