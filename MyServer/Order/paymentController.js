import stripe from '../Stripe/Stripe.js';
import userModel from '../Modules/User.js';
const paymentController =async (req,res) => {
    try {
        const {cartItems} = req.body;
        const user = await userModel.findOne({_id:req.user.id});
        const params = {
            submit_type : 'pay',
            mode:'payment',
            payment_method_types:['card'],
            billing_address_collection :'auto',
            // shipping_options: [
            //     {
            //         shipping_rate:'shr_1PkUVVHVWrUNwtS4DxPGB2PK'
            //     }
            // ],
            customer_email:user.email,
            metadata:{
                userId : req.user.id
            },
            line_items:cartItems.map((item,index)=>{
                return{
                    price_data : {
                        currency : 'inr',
                        product_data : {
                            name: item.productId.Title,
                            images : item.productId.Image,
                            metadata : {
                                productId : item.productId._id
                            }
                        },
                        unit_amount : item.productId.DiscountPrice*100
                    },
                    adjustable_quantity:{
                        enabled:true,
                        minimum : 1
                    },
                    quantity: item.quantity
                }
            }),

            success_url : `http://localhost:3000/success`,
            cancel_url : `http://localhost:3000/cancel` 
        }
        const session = await  stripe.checkout.sessions.create(params);
        res.status(303).json(session)
    } catch (error) {
        console.log(error)
        res.json({
            message:error?.message || error,
            error:true,
            success:false
        })
    }
}
export default paymentController
