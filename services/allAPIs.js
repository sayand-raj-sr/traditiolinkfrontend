import { serverURL }  from "./serverURL";
import commonAPI from "./commonAPI";    

//1 register

export const registerUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

//2 login

export const loginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

//googlelogin

export const GoogleUserloginAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

//addevent handler

export const AddeventhandlerAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/addevnthandler`,reqBody,{})
}

// add event

export const addEventAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addevent`,reqBody,reqHeader)
}

//get homeevent

export const gethomeeventAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/gethomeevent`,{},{})
}

//get allevents

export const getalleventsAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getallevents`,{},reqHeader)
}
//get allevents admin

export const getalleventsadminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getallevents`,{},reqHeader)
}
//get all event eventhandler
export const getalleventshandlerAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getallevents`,{},reqHeader)
}

//view a event
export const viewAEventAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewevent/${id}`,{},reqHeader)
}
//view a event for handler
export const viewAEventfrhandlerAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/vieweventhandler/${id}`,{},reqHeader)
}

//add post
export const addpostAPI= async(reqBody,reqHeader) => {
  return await commonAPI('POST',`${serverURL}/api/addpost`,reqBody,reqHeader);
};

////get all posts
export const getallpostAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getallposts`,{},reqHeader)
}

//add history

export const posthistoryAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addhistory`,reqBody,reqHeader)
}

//view all history
export const getallhistoryAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allhistory`,{},reqHeader)
}
export const getallhistoryhandlerAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allhistoryhandler`,{},reqHeader)
}
export const getallhistoryadminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allhistoryadmin`,{},reqHeader)
}

//view history
export const viewAHistoryAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewhistory/${id}`,{},reqHeader)
}
//view history handler
export const viewAHistoryhandlerAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewhistoryhandler/${id}`,{},reqHeader)
}

//delete history
export const deleteAHistoryAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deletehistory/${id}`,{},reqHeader)
}

//delete event
export const deleteAeventAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteevent/${id}`,{},reqHeader)
}
//edit event
export const EditAeventAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/editevent/${id}`,reqBody,reqHeader)
}

//delete event for handler
export const deleteeventfrhandlerAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteeventfrhandler/${id}`,{},reqHeader)
}

//get all users admin
export const getallusersAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allusers`,{},reqHeader)
}
//get all eventhandler admin
export const getalleventhandlerAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/alleventhandler`,{},reqHeader)
}

//updare user profile

export const updateuserAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-user`,reqBody,reqHeader)
}

//get user

export const getuserAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getuser`,{},reqHeader)
}
//updare user eventhandler

export const updateeventhandlerAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-eventhandler`,reqBody,reqHeader)
}

//get eventhandler

export const geteventhandlerAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/geteventhandler`,{},reqHeader)
}
//updare user eventhandler

export const updateadminAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin`,reqBody,reqHeader)
}

//get eventhandler

export const getadminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getadminprofile`,{},reqHeader)
}

//getpostuser
export const getpostuserAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getpostuser`,{},reqHeader)
}
//view a post
export const viewApostAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewsinglepost/${id}`,{},reqHeader)
}
//like and unlike
export const likePostAPI = async (id, reqHeader) => {
  return await commonAPI('PUT',`${serverURL}/api/like/${id}`, {}, reqHeader );
};

//add review
export const postreviewAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addreview`,reqBody,reqHeader)
}
//edit history
export const EditAhistoryAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/edithistory/${id}`,reqBody,reqHeader)
}

//get home review

export const gethomereviewAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/viewHomereview`,{},{})
}

//get all review admin
export const getallreviewsadminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getallreview`,{},reqHeader)
}
//get all users eventhandler
export const getallreviewshandlerAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewallreview`,{},reqHeader)
}
//delete  review for handler
export const deletereviewfrhandlerAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deletereview/${id}`,{},reqHeader)
}
//delete  review for admin
export const deletereviewfradminAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deletereviewadmin/${id}`,{},reqHeader)
}

///payment
export const paymentAPI=async(reqBody,reqHeader)=>{
  return await commonAPI('POST', `${serverURL}/api/makepayment`, reqBody, reqHeader)
}
///payment cunstom
export const customepaymentAPI=async(reqBody,reqHeader)=>{
  return await commonAPI('POST',`${serverURL}/api/makecustompayment`, reqBody, reqHeader)
}

// add customeevent

export const addCustomEventAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addcutomizeevent`,reqBody,reqHeader)
}
// get customeevent

export const getCustomEventAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewcustomeevent`,{},reqHeader)
}

//view custome event
export const viewAcustomeAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewcustomehandler/${id}`,{},reqHeader)
}

//edit customeevent
export const EditAcustomeventAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/editcustomevent/${id}`,reqBody,reqHeader)
}

//view custome event user
export const viewcustomeeventuserAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewcustommeventuser`,{},reqHeader)
}

//view a custom event user
export const viewAcustomeventuserAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewsinglecustomeuser/${id}`,{},reqHeader)
}
