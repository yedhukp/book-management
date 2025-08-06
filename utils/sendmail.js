const nodemailer = require('nodemailer')
require('dotenv').config()

const sendmail = async(to,subject,html)=>{
    const transport = nodemailer.createTransport({
        service : 'gmail',
        auth : {
            user : process.env.MAIL_ID,
            pass : process.env.MAIL_PASSWORD
        }
    })

    const mailoption = {
        from : `"my team" <${process.env.MAIL_ID}`,
        to,
        subject,
        text : 'Hello, you have been registered successfully!',
        html : html || '<p>Hello</p>'
    }
    await transport.sendMail(mailoption)
}
module.exports=sendmail