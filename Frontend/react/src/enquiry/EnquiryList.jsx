// import React from "react";
// import {
//   Table, TableBody, TableCell, TableHead,
//   TableHeadCell, TableRow, Button
// } from "flowbite-react";

// export default function EnquiryList({ data }) {
//   console.log(data);
//   return (
//     <div className="bg-gray-200 p-4">
//       <h2 className="text-[20px] font-bold mb-4">Enquiry List</h2>

//       <div className="overflow-x-auto">
//         <Table>

//           {/* ✅ FIXED */}
//           <TableHead>
//             <TableRow>
//               <TableHeadCell>Sr No</TableHeadCell>
//               <TableHeadCell>Name</TableHeadCell>
//               <TableHeadCell>Email</TableHeadCell>
//               <TableHeadCell>Phone</TableHeadCell>
//               <TableHeadCell>Message</TableHeadCell>
//               <TableHeadCell>Delete</TableHeadCell>
//               <TableHeadCell>Edit</TableHeadCell>
//             </TableRow>
//           </TableHead>

//           <TableBody className="divide-y">
//             {
//               data.length >= 1
//                 ? data.map((item, index) => (
//                     <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
//                       <TableCell>{index + 1}</TableCell>
//                       <TableCell>{item.name}</TableCell>
//                       <TableCell>{item.email}</TableCell>
//                       <TableCell>{item.phone}</TableCell>
//                       <TableCell>{item.message}</TableCell>

//                       <TableCell>
//                         <Button className="bg-red-500 text-white px-4 py-2 rounded-md">
//                           Delete
//                         </Button>
//                       </TableCell>

//                       <TableCell>
//                         <Button className="bg-blue-500 text-white px-4 py-2 rounded-md">
//                           Edit
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 : (
//                   <TableRow>
//                     <TableCell colSpan={7} className="text-center">
//                       NO Data Found
//                     </TableCell>
//                   </TableRow>
//                 )
//             }
//           </TableBody>

//         </Table>
//       </div>
//     </div>
//   );
// }





































import React from "react";

import { Button } from "flowbite-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

export default function EnquiryList({ data, getAllEnquiry, Swal, setFormData }) {
  let deleteRow = (delid) => {

    Swal.fire({  
    title: "Do you want to save the changes?",
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Save",
 }).then((result) => {
  /* Read more about isConfirmed, isDenied below */

  if (result.isConfirmed) {

   axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
    .then((res)=>{
      toast.success("Enquiry deleted successfully");
      getAllEnquiry();
    })

    Swal.fire("Saved!", "", "success");
  } else if (result.isDenied) {
    Swal.fire("Changes are not saved", "", "info");
  } 
})};

  let editRow = (editid) => {
    axios.get(`http://localhost:8020/api/website/enquiry/single/${editid}`)
    .then((res)=>{
      let data = res.data
      setFormData(data.enquiry);
    })
  };
  return (
    <div className="bg-gray-200 p-4">
      
      <h2 className="text-[20px] font-bold mb-4 ">Enquiry List</h2>
      <div className="overflow-x-auto ">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr No</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
              <TableHeadCell>Edit</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {data.length >= 1 ? (
              data.map((item, index) => {
                return (
                  <TableRow
                    key={index}
                    className="bg-white dark:border-gray-700 dark:bg-gray-800"
                  >
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.message}</TableCell>
                    <TableCell>
                      <Button type="button" onClick={() => deleteRow(item._id)} className="bg-red-500 text-white px-4 py-2 rounded-md">
                        Delete
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button type="button" onClick={() => editRow(item._id)} className="bg-blue-500 text-white px-4 py-2 rounded-md">
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={8} className="text-center">
                  NO Data Found{" "}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
