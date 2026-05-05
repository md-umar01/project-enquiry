
import React, { useEffect, useState } from "react";
import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
import {Table,TableBody,TableCell,TableHead,TableHeadCell,TableRow,} from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import EnquiryList from "./enquiry/EnquiryList";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import axios from "axios";

export default function Enquiry() {

  const [enquiryList, setEnquiryList] = useState([]);
  let [formData, setFormData] = useState({

      name: "",
      email: "",
      phone: "",
      message: "",
      _id: "",

})
  let saveEnquiry = (e) => {

    e.preventDefault();

    // let forfData ={
    //   name: e.target.name.value,
    //   email: e.target.email.value,
    //   phone: e.target.phone.value,
    //   message: e.target.message.value
    // }


    if(formData._id){

      axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`, formData)
      .then((res)=>{
       
        toast.success("Enquiry updated successfully");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",    
          _id: ""      
        })
        getAllEnquiry();
      })
    }
    else{

    axios.post(`http://localhost:8020/api/website/enquiry/insert`, formData)
    .then((res)=>{
    console.log(res.data);
    toast.success("Enquiry saved successfully");
    setFormData({
    name: "",
    email: "",
    phone: "",
    message: "",          
    _id: ""      
    })
      getAllEnquiry();
  })
}
}

  let getAllEnquiry = () => {
   axios.get(`http://localhost:8020/api/website/enquiry/view`)
    .then((res)=>{

      console.log("Api response:",res.data)
      
     if(res.data.status === 1){
          setEnquiryList(res.data.enquiryList);
      }
    })  
    .catch((err)=>console.log(err))
  }

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = {...formData}
    oldData[inputName] = inputValue;
    setFormData(oldData);
  }

  console.log(formData);
  
    useEffect(() => {
      getAllEnquiry();
    }, []);


    return (
    
    <div>
    <ToastContainer/>
      <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>

      <div className="grid grid-cols-[30%_auto] gap-4 ">
        <div className="bg-gray-200 p-4 ">
          <h2 className="text-[20px] font-bold ">Enquiry Form</h2>

          <form action="" onSubmit={saveEnquiry}>
              
            <div className="py-3 ">
              <Label htmlFor="name">Your Name</Label>
              <TextInput
                type="text"
                value={formData.name}
                onChange={getValue}
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="py-3 ">
              <Label htmlFor="email">Your Email</Label>
              <TextInput
                type="email"
                value={formData.email}
                onChange={getValue}
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="py-3 ">
              <Label htmlFor="phone">Your Phone</Label>
              <TextInput
                type="text"
                value={formData.phone}
                onChange={getValue}
                name="phone"
                placeholder="Enter your phone"
                required
              />
            </div>
            <div className="py-3 ">
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="comment"
                name="message"
                value={formData.message}
                onChange={getValue}
                placeholder="Leave a comment..."
                required
                rows={4}
              />
            </div>
            <div className="py-3">
              <Button type="submit" className="w-[100%]" color="blue">
              {formData._id ? "Update" : "Save"}
                
              </Button>
            </div>
          </form>
        </div>
        <EnquiryList data={enquiryList} getAllEnquiry={getAllEnquiry} Swal={Swal} setFormData={setFormData} />
      </div>
    </div>
  );
}