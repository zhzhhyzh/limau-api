const USERNAMEISREQUIRED = 'Username is required';
const PASSWORDISREQUIRED = 'Password is required';
const INVALIDKEY = 'Invalid API Key';
const USERALREADYEXIST = "Username already in use";
const LOGINFAILED = "Login Failed. Please Contact Administrator";
const INCORRECTPASS = "Incorrect username or password";
const USERNOTFOUND = "User not found";
const NAMEISREQUIRED = "Name is required";
const NORECORDFOUND = "Record not found";
const RECORDEXISTS = "Record already exists";
const CURRENTPASSWORDISREQUIRED = "Current password is required";
const NEWPASSWORDISREQUIRED = "New password is required";
const CONFIRMPASSWORDISREQUIRED = "Confirm password is required";
const PASSWORDMISMATCH = "New Password and Confirm Password does not match";
const IDNPASSWORDSAME = "Your username and password is too similar, change a new password";
const EMAILISREQUIRED = "Email Address is required";
const UNAUTHORIZED = "Unauthorized Access";
const APINOTFOUND = "API Not found";
const UNEXPECTEDERROR = "Unexpected error occurred. please contact administrator";
const FIELDISREQUIRED = "Field is Required";
const INVALIDVALUELENGTH = "Invalid Value Length - Maximum &length Characters";
const MAXDOCUMENTUPLOAD = "Maximum Uploadable Document Exceed - Maximum &length File";
const INVALIDFILELENGTH = "Invalid Uploaded Document Length - Maximum &length MB";
const INVALIDFILETYPE = "Invalid Uploaded Document Type";
const DOCUMENTNOTFOUND = "Document Searched Not Found";
const FUTUREDATE = "Date Cannot Be Future Date";
const PASTDATE = "Date Cannot be Past Date";
const MISSINGDOCUMENT = "One or More Document is/are Missing";
const DOCUMENTISREQUIRED = "Document is Required";
const INVALIDDATAVALUE = "Invalid Data Value";
const INVALIDAUTHORITY = "Invalid Authority To Perform This Action";
const INVALIDSTATUS = "Invalid Status to Perform Current Action";
const INVALIDRECEIVER = "One or more Receiver Email Address is Invalid";
const INVALIDCCRECEIVER = "One or more CC Email Address is Invalid"
const RECORDIDISREQUIRED = "System Record ID is Required";
const MULTIPLELOGIN = "Account Logged On From Other Device";
const INVALIDPASSWORD = "Current Password is Incorrect";
const PASSWORDCANNOTSAME = "New Password Cannot be Same with Current Password";
const PASSWORDMNOTMATCH = "New Password & Confirm Password Must be Same";
const MEMBEREXPIRED = "Your Membership Has Been Expired, Please Contact Admin for Further Assistance";
const RESETUSED = "Reset Password Request already expired, please request a new one";
const INVALIDRESETUID = "Invalid Reset Password Request, Please send a new request via Forget Password";
const UPDATEFAILED = "Failed to Update Record, Please Contact Administrator";
const ACCOUNTCLOSED = "Account Has Been Closed, Please Contact Customer Service for Further Inquiry";
const ACCOUNTLOCKED = "Account Has Been Locked, Please Contact Customer Service for Further Inquiry";
const RESETDENIED = "This account has been closed. Password reset request denied";
const INVALIDVALUELENGTHMIN = "Invalid Value Length - Minimum &length Characters";
const REPORTTYPEISREQUIRED = "Report Type is Required";
const INVALIDDATERANGE = "Invalid Date Range. To Date cannot be greater than From Date";
const INVALIDOTP = "Invalid OTP";
const PHNNOTVERIFICATION = "Mobile Number not Verified, Please Perform Verification Before Proceed";
const PHONENUMBERISREQUIRED = "Mobile Number is Required";
const ACTIONFREQEXCEEDTODAY = "Please Try Again Tomorrow";
const ACTIONFREQEXCEED = "Please Try Again After &length Seconds";
const INVALIDUSERNAMEEXIST = "Invalid Username, Username in use";
const INSUFFICIENTPOINTBAL = "Insufficient Point Balance to Claim the Deal";
const DATERANGEISREQUIRED = "Date Range is Required";
const INVALIDMONTH = "Invalid Month";
const INVALIDYEAR = "Invalid Year";
const INVALIDORDERSTATUS = "Invalid Order Status to Perform The Action";
const MEMBERNOTFOUND = "Member Not Found";
const INVALIDMEMBERSTATUS = "Invalid Member Status to Perform The Action";
const INCORRECTUSERPASS = "Invalid Username or Password";
const PREVIOUSREQUESTPENDING = "Fail to Request Remove Data, Previously Submitted Request is Pending";
const EMAILEXIST = "Invalid Email, Email in use";
const INVALIDDOCUMENTTYPEJSON = "Invalid Document Type - JSON Only!";
const REFERRALNOTFOUND = "Referral Not Found !";
const OWNREFER = "Cant Refer Own Account !";
const INVALIDEMAIL = "Invalid email address found!"
const INVALIDCOVERAGEPLAN = "Invalid GAP Coverage Plan";
const POLICYNOTFOUND = "No Active Policy Found For The Selected Vehicle";
const MDCANTREMOVE = "Main Driver Cannot be Removed";
const ASSIGNUNAVAILABLE = "Cannot Assign to the selected Driver";
const INVALIDACTION = "Invalid Action, Approve or Reject only";
const INVALIDUSER = "Invalid User Status to Perform the Action";
const EXISTINGMD = "Invalid User, The User is existing Main Driver";
const GENQUOTEERROR = "Error Generating Quotation";
const INVALIDRECVEMAIL = "Invalid Receiver(s) Email Address";
const INVALIDCCRECVEMAIL = "Invalid CC Receiver(s) Email Address";
const INVALIDQUOT = "Invalid Quotation";
const INVALIDPROMOCODE = "Invalid Promo Code";
const PROMOCODEEXPIRED = "Promo Code Has Been Expired";
const PROMOCODELIMIT = "Promo Code Has Been Fully Redeemed";
const PROMOCODETERMS = "Promo Code Terms & Condition Not Met";
const REFERRALEXISTS = "Account Already have an existing Referral";

const GENPOLERROR = "Error Generating Policy";
const GENPOLVRERROR = "Error Generating Policy Version";
const GENVEHERROR = "Error Generating Vehicle";
const GENCIFERROR = "Error Generating CIF";
const GENTRNERROR = "Error Generating Transactions";
const GENQUOERROR = "Error Generating Quotation";
const GENPRCIFERROR = "Error Generating Purchaser CIF";
const GENHDCIFERROR = "Error Generating Holder CIF";
const GENMDCIFERROR = "Error Generating Main Driver CIF";
const UPDCIFERROR = "Error updating CIF";

const CASEREFERRED = "We need more time to assess your case. Please check our response in the Notification section";
const MTADRAFTEXIST = "MTA Draft Exist, Please try again later";
const FAILEDTOGETNCD = "Unable to retrieve NCD record, please ensure the correct Vehicle Number and ID Number is provided";
const VEHICLEIDNOTMATCH = "Vehicle and Registered ID Not Match";
const MAXVEHICLEREACHED = "Unable to Add Vehicle, Vehicle Limit Reached";

const I2GOCLAIMERROR = "I2go Claim Error";
const POLICYVERSIONIDISREQUIRED = "Policy Version Id is required";
const I2GORISKERROR = "I2go Update Risk Error";
const PROMOCODENOTFOUND = "Promo Code Not Found";
const VEHICLENOTFOUND = "Vehicle Not Found";
const QUOTATIONNOTFOUND = "Quotation Not Found";
const POLICYNOTACTIVATEDYET = "Policy Not Activated Yet";
const FAILEDTOTRANSFERNCD = "Failed to Transfer NCD, Vehicle & ID Number not Match";
const INVALIDPOLICYSTATUS = "Invalid Policy Status to Perform this Action";
const POLICYEXPIRED = "Unable to Perform this Action, Policy is Expired";
const I2GOUSERNOTFOUND = "I2go User Not Found";
const ATTACHMENTNOTFOUND = "Attachment Not Found";
const INSUFFICIENTBALANCE = "Transaction Amount exceeds Account Balance";
const POLICYISACTIVE = "Unable to Delete Vehicle, Policy is Still Active";

module.exports = {
    USERNAMEISREQUIRED: USERNAMEISREQUIRED,
    PASSWORDISREQUIRED: PASSWORDISREQUIRED,
    INVALIDKEY: INVALIDKEY,
    USERALREADYEXIST: USERALREADYEXIST,
    LOGINFAILED: LOGINFAILED,
    INCORRECTPASS: INCORRECTPASS,
    USERNOTFOUND: USERNOTFOUND,
    NAMEISREQUIRED: NAMEISREQUIRED,
    NORECORDFOUND: NORECORDFOUND,
    RECORDEXISTS: RECORDEXISTS,
    CURRENTPASSWORDISREQUIRED: CURRENTPASSWORDISREQUIRED,
    NEWPASSWORDISREQUIRED: NEWPASSWORDISREQUIRED,
    CONFIRMPASSWORDISREQUIRED: CONFIRMPASSWORDISREQUIRED,
    PASSWORDMISMATCH: PASSWORDMISMATCH,
    IDNPASSWORDSAME: IDNPASSWORDSAME,
    EMAILISREQUIRED: EMAILISREQUIRED,
    UNAUTHORIZED: UNAUTHORIZED,
    APINOTFOUND: APINOTFOUND,
    UNEXPECTEDERROR: UNEXPECTEDERROR,
    FIELDISREQUIRED: FIELDISREQUIRED,
    INVALIDVALUELENGTH: INVALIDVALUELENGTH,
    MAXDOCUMENTUPLOAD: MAXDOCUMENTUPLOAD,
    INVALIDFILELENGTH: INVALIDFILELENGTH,
    INVALIDFILETYPE: INVALIDFILETYPE,
    DOCUMENTNOTFOUND: DOCUMENTNOTFOUND,
    FUTUREDATE: FUTUREDATE,
    PASTDATE: PASTDATE,
    MISSINGDOCUMENT: MISSINGDOCUMENT,
    DOCUMENTISREQUIRED: DOCUMENTISREQUIRED,
    INVALIDDATAVALUE: INVALIDDATAVALUE,
    INVALIDAUTHORITY: INVALIDAUTHORITY,
    INVALIDSTATUS: INVALIDSTATUS,
    INVALIDRECEIVER: INVALIDRECEIVER,
    INVALIDCCRECEIVER: INVALIDCCRECEIVER,
    RECORDIDISREQUIRED: RECORDIDISREQUIRED,
    MULTIPLELOGIN: MULTIPLELOGIN,
    INVALIDPASSWORD: INVALIDPASSWORD,
    PASSWORDCANNOTSAME: PASSWORDCANNOTSAME,
    PASSWORDMNOTMATCH: PASSWORDMNOTMATCH,
    MEMBEREXPIRED: MEMBEREXPIRED,
    RESETUSED: RESETUSED,
    INVALIDRESETUID: INVALIDRESETUID,
    UPDATEFAILED: UPDATEFAILED,
    ACCOUNTCLOSED: ACCOUNTCLOSED,
    ACCOUNTLOCKED: ACCOUNTLOCKED,
    RESETDENIED: RESETDENIED,
    INVALIDVALUELENGTHMIN: INVALIDVALUELENGTHMIN,
    REPORTTYPEISREQUIRED: REPORTTYPEISREQUIRED,
    INVALIDDATERANGE: INVALIDDATERANGE,
    INVALIDOTP: INVALIDOTP,
    PHNNOTVERIFICATION: PHNNOTVERIFICATION,
    PHONENUMBERISREQUIRED: PHONENUMBERISREQUIRED,
    ACTIONFREQEXCEEDTODAY: ACTIONFREQEXCEEDTODAY,
    ACTIONFREQEXCEED: ACTIONFREQEXCEED,
    INVALIDUSERNAMEEXIST: INVALIDUSERNAMEEXIST,
    INSUFFICIENTPOINTBAL: INSUFFICIENTPOINTBAL,
    DATERANGEISREQUIRED: DATERANGEISREQUIRED,
    INVALIDMONTH: INVALIDMONTH,
    INVALIDYEAR: INVALIDYEAR,
    INVALIDORDERSTATUS: INVALIDORDERSTATUS,
    MEMBERNOTFOUND: MEMBERNOTFOUND,
    INVALIDMEMBERSTATUS: INVALIDMEMBERSTATUS,
    INCORRECTUSERPASS: INCORRECTUSERPASS,
    PREVIOUSREQUESTPENDING: PREVIOUSREQUESTPENDING,
    EMAILEXIST: EMAILEXIST,
    INVALIDDOCUMENTTYPEJSON: INVALIDDOCUMENTTYPEJSON,
    REFERRALNOTFOUND: REFERRALNOTFOUND,
    OWNREFER: OWNREFER,
    INVALIDEMAIL: INVALIDEMAIL,
    INVALIDCOVERAGEPLAN: INVALIDCOVERAGEPLAN,
    POLICYNOTFOUND: POLICYNOTFOUND,
    MDCANTREMOVE: MDCANTREMOVE,
    ASSIGNUNAVAILABLE: ASSIGNUNAVAILABLE,
    INVALIDACTION: INVALIDACTION,
    INVALIDUSER: INVALIDUSER,
    EXISTINGMD: EXISTINGMD,
    GENQUOTEERROR: GENQUOTEERROR,
    INVALIDRECVEMAIL: INVALIDRECVEMAIL,
    INVALIDCCRECVEMAIL: INVALIDCCRECVEMAIL,
    INVALIDQUOT: INVALIDQUOT,
    INVALIDPROMOCODE: INVALIDPROMOCODE,
    PROMOCODEEXPIRED: PROMOCODEEXPIRED,
    PROMOCODELIMIT: PROMOCODELIMIT,
    PROMOCODETERMS: PROMOCODETERMS,
    REFERRALEXISTS: REFERRALEXISTS,
    GENPOLERROR: GENPOLERROR,
    GENPOLVRERROR: GENPOLVRERROR,
    GENVEHERROR: GENVEHERROR,
    GENCIFERROR: GENCIFERROR,
    GENTRNERROR: GENTRNERROR,
    GENQUOERROR: GENQUOERROR,
    GENPRCIFERROR: GENPRCIFERROR,
    GENHDCIFERROR: GENHDCIFERROR,
    GENMDCIFERROR: GENMDCIFERROR,
    CASEREFERRED: CASEREFERRED,
    MTADRAFTEXIST: MTADRAFTEXIST,
    FAILEDTOGETNCD: FAILEDTOGETNCD,
    VEHICLEIDNOTMATCH: VEHICLEIDNOTMATCH,
    MAXVEHICLEREACHED: MAXVEHICLEREACHED,
    I2GOCLAIMERROR: I2GOCLAIMERROR,
    POLICYVERSIONIDISREQUIRED: POLICYVERSIONIDISREQUIRED,
    I2GORISKERROR: I2GORISKERROR,
    PROMOCODENOTFOUND: PROMOCODENOTFOUND,
    VEHICLENOTFOUND: VEHICLENOTFOUND,
    QUOTATIONNOTFOUND: QUOTATIONNOTFOUND,
    POLICYNOTACTIVATEDYET: POLICYNOTACTIVATEDYET,
    FAILEDTOTRANSFERNCD: FAILEDTOTRANSFERNCD,
    INVALIDPOLICYSTATUS: INVALIDPOLICYSTATUS,
    POLICYEXPIRED: POLICYEXPIRED,
    I2GOUSERNOTFOUND: I2GOUSERNOTFOUND,
    ATTACHMENTNOTFOUND: ATTACHMENTNOTFOUND,
    INSUFFICIENTBALANCE: INSUFFICIENTBALANCE,
    UPDCIFERROR: UPDCIFERROR,
    POLICYISACTIVE: POLICYISACTIVE
}
