import stripe from "../Stripe/Stripe.js";
import cartModel from "../Modules/cartModel.js";
import orderModel from "../Modules/OrderModel.js";
// const stripe = require('../../config/stripe');
// const cartModel = require('../../models/cartProductModel');
// const orderModel = require('../../models/orderProductModel');



const endpointSecret  = process.env.STRIPE_WEBHOOK_SECRET_KEY

async function getLineItems(lineItems ){
  let productItems = []

  if(lineItems?.data?.length){
    for(const item of lineItems.data){
      const product = await stripe.products.retrieve(item.price.product);
      const productId = product.metadata.productId

      const productData = {
        productId : productId,
        name:product.name,
        price: item.price.unit_amount / 100,
        quantity: item.quantity,
        image: product.images
      }

      productItems.push(productData)

    }
  }

  return productItems
}

const webhooks = async(request,response)=>{
    const sig = request.headers['stripe-signature'];
    const  payloadString = JSON.stringify(request.body);
    const header = stripe.webhooks.generateTestHeaderString({
        payload : payloadString,
        secret: endpointSecret,
    })
  let event;

  try {
    event = stripe.webhooks.constructEvent(payloadString, header, endpointSecret);
  } catch (err) {
    response.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;

      const lineItems = await stripe.checkout.sessions.listLineItems(session.id)
      const productDetails = await getLineItems(lineItems);
      const orderDetails =  {
        productDetails : productDetails,
        email : session.customer_email,
        userId : session.metadata.userId,
        paymentDetails : {
          paymentId : session.payment_intent ,
          payment_method_type : session.payment_method_types,
          payment_status : session.payment_status
        },
        // shipping_options : session.shipping_options.map((s)=>{
        //   return {
        //     ...s, 
        //     shipping_amount: s.shipping_amount / 100 
        //   }
        // }),
        totalAmount : session.amount_total / 100
      }
      console.log("Order details : ",orderDetails);
      const order = new orderModel(orderDetails)
      const saveOrder = await order.save();
      console.log("saved order",saveOrder);
      console.log("metadata",session.metadata.userId);
      console.log("session : ",session);
      if(saveOrder?._id){
        const deleteCartItems = await cartModel.deleteMany({userId : session.metadata.userId});
        console.log("Deleted cart items : ",deleteCartItems);
      }
      break;
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }
 
  response.status(200).send()

}

export default webhooks