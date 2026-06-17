const nodemailer = require("nodemailer");

const sendStatusEmail = async (order, status) => {

  try {

    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS,

      },

    });

    await transporter.sendMail({

      from: process.env.EMAIL_USER,

      to: order.userEmail,

      subject: `Campus Canteen - Order Status Updated`,

      html: `

      <div style="font-family:Arial;padding:20px">

        <h2>Hello ${order.userName} 👋</h2>

        <p>Your order status has been updated.</p>

        <hr>

        <h3>Food: ${order.foodName}</h3>

        <h3>Price: ₹${order.foodPrice}</h3>

        <h2 style="color:orange">
          Status: ${status}
        </h2>

        <hr>

        <p>
          Thank you for using Campus Canteen.
        </p>

      </div>

      `,

    });

  } catch (error) {

    console.log("Email Error:", error);

  }

};

module.exports = sendStatusEmail;