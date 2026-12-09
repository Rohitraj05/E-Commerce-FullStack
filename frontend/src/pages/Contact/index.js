import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button, Card, CardContent } from "@mui/material";
import './style.css'

const ContactPage = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data: ", data);
    alert("Message sent successfully!");
    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 mt-5">
      <Card className="w-full max-w-3xl shadow-2xl rounded-2xl p-8 card1 mt-5  mb-5" style={{height:'700px'}}>
        <CardContent>
          <h1 className="text-3xl font-bold mb-6 text-center text-indigo-800"> Contact Page</h1>
          <p className="text-gray-700 mb-8 text-center">Feel free to reach out for any inquiries or issues. We're here to help!</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                {...register("name", { required: true })} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                {...register("email", { required: true })} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea
                placeholder="Write your message here..." 
                {...register("message", { required: true })} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none h-32"
              />
            </div>

            
            <div>
            <Button 
                type="submit" 
                className="px-6 py-3 button1 bg-body-secondary "
              >
                Send Message
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactPage;